import { HttpRequest } from '@smithy/protocol-http';
import { User, signHttpRequestByUser } from './cognito-helpers';

interface AppSyncRequest {
    query: string;
    input: any;
    user: User | null;
}

export async function sendHttpRequest(request: HttpRequest) {
    const response = await fetch(process.env.APPSYNC_ENDPOINT!, request);

    return await response.json();
}

async function buildHttpRequest(request: AppSyncRequest, url: URL): Promise<HttpRequest> {
    if (request.user) {
        const httpRequest = new HttpRequest({
            path: url.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                host: url.host,
            },
            body: JSON.stringify({ query: request.query, variables: { input: request.input } }),
        });

        return await signHttpRequestByUser(httpRequest, request.user);
    }

    return new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.X_API_KEY!,
            host: url.host,
        },
        body: JSON.stringify({ query: request.query, variables: { input: request.input } }),
    });
}

export async function sendAppSyncRequest(request: AppSyncRequest, _input: any) {
    const url = new URL(process.env.APPSYNC_ENDPOINT!);

    const signedHttpRequest = await buildHttpRequest(request, url);

    return await sendHttpRequest(signedHttpRequest);
}

export async function getSchema(request: AppSyncRequest) {
    const response = await sendAppSyncRequest(request, {});

    expect(response.data.__schema).toBeTruthy();

    return response.data.__schema;
}
