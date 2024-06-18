import { HttpRequest } from '@smithy/protocol-http';
import { signHttpRequestByUser } from './cognito-helpers';

const endpoint = 'https://dqelwp6fsbhxhip2nizdaiy4ne.appsync-api.us-west-2.amazonaws.com/graphql';

describe('endpoint tests', () => {
    const helloWorldQuery = `
    query {
      hello
    }
    `;

    const url = new URL(endpoint);
    const helloRequest = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            host: url.host,
        },
        body: JSON.stringify({ query: helloWorldQuery }),
    });

    it('should reject GraphQL query without Cognito authentication', async () => {
        const response = await fetch(endpoint, helloRequest);

        const data = await response.json();

        expect(data).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Valid authorization header not provided.' }],
        });
    });

    it('should sign an http request and keep its fields', async () => {
        const signedHelloRequest = await signHttpRequestByUser(helloRequest, '8qzli5ph46@mailcurity.com', 'QWEasd123$');

        expect(signedHelloRequest.method).toEqual('POST');
        expect(signedHelloRequest.path).toEqual('/graphql');
        expect(signedHelloRequest.headers['host']).toEqual(
            'dqelwp6fsbhxhip2nizdaiy4ne.appsync-api.us-west-2.amazonaws.com',
        );

        // This part is dynamic so we cannot test exact values
        expect(signedHelloRequest.headers['authorization']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-content-sha256']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-date']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-security-token']).not.toBeUndefined();
    });
});
