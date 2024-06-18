import { HttpRequest } from '@smithy/protocol-http';
import { signHttpRequestByUser } from './cognito-helpers';

const endpoint = 'https://dqelwp6fsbhxhip2nizdaiy4ne.appsync-api.us-west-2.amazonaws.com/graphql';

describe('endpoint tests', () => {
    const helloWorldQuery = `
    query {
      hello
    }
    `;

    it('should reject GraphQL query without Cognito authentication', async () => {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: helloWorldQuery }),
        });

        const data = await response.json();

        expect(data).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Valid authorization header not provided.' }],
        });
    });

    it('should sign an http request', async () => {
        const request = new HttpRequest({
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: helloWorldQuery }),
        });

        const signedHttpRequest = await signHttpRequestByUser(request, '8qzli5ph46@mailcurity.com', 'QWEasd123$');

        expect(signedHttpRequest.headers['authorization']).not.toBeUndefined();
        expect(signedHttpRequest.headers['x-amz-content-sha256']).not.toBeUndefined();
        expect(signedHttpRequest.headers['x-amz-date']).not.toBeUndefined();
        expect(signedHttpRequest.headers['x-amz-security-token']).not.toBeUndefined();
    });
});
