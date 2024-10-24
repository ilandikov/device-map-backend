import { HttpRequest } from '@smithy/protocol-http';
import { sendAppSyncRequest, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

describe('AppSync helpers tests - basic request', () => {
    it('should reject a request without authorization header', async () => {
        const withoutAuthHeader = new HttpRequest({
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: 'query' }),
        });

        const response = await sendAppSyncRequest(withoutAuthHeader);

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Valid authorization header not provided.' }],
        });
    });
});

describe('AppSync helpers tests - authorised user', () => {
    it('should reject a query with non existent resolver', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        // @ts-expect-error
        const response = await sendAppSyncRequestAsTestUser({ query: helloWorldQuery });

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Permission denied' }],
        });
    });

    it('should reject request without query field', async () => {
        const badQuery = 'thisIsNotAQuery!!!';

        // @ts-expect-error
        const response = await sendAppSyncRequestAsTestUser({ query: badQuery });

        expect(response).toEqual({
            errors: [{ errorType: 'MalformedHttpRequestException', message: 'Unable to parse GraphQL query.' }],
        });
    });
});
