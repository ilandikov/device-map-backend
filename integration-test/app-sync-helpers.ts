import { HttpRequest } from '@smithy/protocol-http';
import { User, signHttpRequestByAnotherTestUser, signHttpRequestByUser } from './cognito-helpers';

interface AppSyncQuery {
    query: string;
    variables: any;
}

export async function sendAppSyncRequest(request: HttpRequest) {
    const response = await fetch(process.env.APPSYNC_ENDPOINT!, request);

    return await response.json();
}

export async function sendAppSyncRequestAsTestUser(request: AppSyncQuery, user: User) {
    const url = new URL(process.env.APPSYNC_ENDPOINT!);

    const httpRequest = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            host: url.host,
        },
        body: JSON.stringify(request),
    });

    const signedHttpRequest = await signHttpRequestByUser(httpRequest, user);

    return await sendAppSyncRequest(signedHttpRequest);
}

export async function sendAppSyncRequestAsAnotherTestUser(request: AppSyncQuery) {
    const url = new URL(process.env.APPSYNC_ENDPOINT!);

    const httpRequest = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            host: url.host,
        },
        body: JSON.stringify(request),
    });

    const signedHttpRequest = await signHttpRequestByAnotherTestUser(httpRequest);

    return await sendAppSyncRequest(signedHttpRequest);
}

export async function sendAppSyncRequestAsAnonymous(request: AppSyncQuery) {
    const url = new URL(process.env.APPSYNC_ENDPOINT!);

    const httpRequest = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.X_API_KEY!,
            host: url.host,
        },
        body: JSON.stringify(request),
    });

    return await sendAppSyncRequest(httpRequest);
}
