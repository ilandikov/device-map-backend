import { HttpRequest } from '@smithy/protocol-http';
import { User, sendAppSyncRequest, sendGraphQLQueryAsUser, signHttpRequestByUser } from './cognito-helpers';

const testUser: User = {
    username: '8qzli5ph46@mailcurity.com',
    password: 'QWEasd123$',
};

describe('endpoint tests', () => {
    it('should reject an empty request without authentication', async () => {
        const emptyRequest = new HttpRequest({
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: 'query' }),
        });

        const response = await sendAppSyncRequest(emptyRequest);

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Valid authorization header not provided.' }],
        });
    });

    it('should sign a request and keep its fields', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        const helloRequest = new HttpRequest({
            path: '/somePath',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                host: 'www.myHost.com',
            },
            body: 'bodyData',
        });

        const signedHelloRequest = await signHttpRequestByUser(helloRequest, testUser);

        expect(signedHelloRequest.method).toEqual('POST');
        expect(signedHelloRequest.path).toEqual('/somePath');
        expect(signedHelloRequest.body).toEqual('bodyData');
        expect(signedHelloRequest.headers['host']).toEqual('www.myHost.com');

        // This part is dynamic so we cannot test exact values
        expect(signedHelloRequest.headers['authorization']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-content-sha256']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-date']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-security-token']).not.toBeUndefined();
    });

    it('should reject a query with non existent API', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        const response = await sendGraphQLQueryAsUser(helloWorldQuery, testUser);

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Permission denied' }],
        });
    }, 10000);

    it('should reject a bad query', async () => {
        const badQuery = 'thisIsNotAQuery!!!';

        const response = await sendGraphQLQueryAsUser(badQuery, testUser);

        expect(response).toEqual({
            errors: [{ errorType: 'MalformedHttpRequestException', message: 'Unable to parse GraphQL query.' }],
        });
    }, 10000);
});
