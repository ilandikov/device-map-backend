import { HttpRequest } from '@smithy/protocol-http';
import { sendAppSyncRequest, sendGraphQLQueryAsUser } from './cognito-helpers';
import { testUser } from './cognito-helpers.test';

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
