import { HttpRequest } from '@smithy/protocol-http';
import { User, signHttpRequestByUser } from './cognito-helpers';

interface AppSyncQuery {
    query: string;
    variables: any;
    user?: User;
}

export async function sendHttpRequest(request: HttpRequest) {
    const response = await fetch(process.env.APPSYNC_ENDPOINT!, request);

    return await response.json();
}

async function buildHttpRequest(request: AppSyncQuery, url: URL): Promise<HttpRequest> {
    if (request.user) {
        const httpRequest = new HttpRequest({
            path: url.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                host: url.host,
            },
            body: JSON.stringify({ query: request.query, variables: { input: request.variables.input } }),
        });

        return await signHttpRequestByUser(httpRequest, request.user!);
    }

    return new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.X_API_KEY!,
            host: url.host,
        },
        body: JSON.stringify(request),
    });
}

export async function sendAppSyncRequest(request: AppSyncQuery, _input: any) {
    const url = new URL(process.env.APPSYNC_ENDPOINT!);

    const signedHttpRequest = await buildHttpRequest(request, url);

    return await sendHttpRequest(signedHttpRequest);
}

export async function sendAppSyncRequestAsAnonymous(request: AppSyncQuery) {
    return await sendAppSyncRequest(request, {});
}
