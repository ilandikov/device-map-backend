import { HttpRequest } from '@smithy/protocol-http';
import { Mutation, Query } from '@mancho-school-t22/graphql-types';
import { User, signHttpRequestByUser } from './cognito-helpers';

export interface AppSyncRequest {
    query: string;
    input: any;
    user: User | null;
    resolver?: keyof Mutation | keyof Query;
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

export async function sendAppSyncRequest(request: AppSyncRequest) {
    const url = new URL(process.env.APPSYNC_ENDPOINT!);

    const httpRequest = await buildHttpRequest(request, url);

    return await sendHttpRequest(httpRequest);
}
