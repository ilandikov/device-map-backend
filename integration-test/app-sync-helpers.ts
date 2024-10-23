import { HttpRequest } from '@smithy/protocol-http';
import { signHttpRequestByUser, testUser } from './cognito-helpers';

interface GraphQLQuery {
    query: string;
    variables?: {
        input: any;
    };
}

export async function sendAppSyncRequest(request: HttpRequest) {
    const response = await fetch(process.env.APPSYNC_ENDPOINT!, request);

    return await response.json();
}

export async function sendAppSyncRequestAsTestUser(request: GraphQLQuery) {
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

    const signedHttpRequest = await signHttpRequestByUser(httpRequest, testUser);

    return await sendAppSyncRequest(signedHttpRequest);
}
