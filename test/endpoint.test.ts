import { HttpRequest } from '@smithy/protocol-http';
import { User, sendGraphQLRequestAsUser } from './cognito-helpers';
import { testUser } from './cognito-helpers.test';

const endpoint = 'https://dqelwp6fsbhxhip2nizdaiy4ne.appsync-api.us-west-2.amazonaws.com/graphql';

describe('endpoint tests', () => {
    it('should reject an empty query without authentication', async () => {
        const emptyRequest = new HttpRequest({
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: 'query' }),
        });

        const response = await fetch(endpoint, emptyRequest);

        expect(await response.json()).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Valid authorization header not provided.' }],
        });
    });

    it('should reject a GraphQL query with non existent API', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        const response = await sendGraphQLRequestAsUser(helloWorldQuery, testUser);

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Permission denied' }],
        });
    }, 10000);

    it('should reject a bad GraphQL query', async () => {
        const badQuery = 'thisIsNotAQuery!!!';

        const response = await sendGraphQLRequestAsUser(badQuery, testUser);

        expect(response).toEqual({
            errors: [{ errorType: 'MalformedHttpRequestException', message: 'Unable to parse GraphQL query.' }],
        });
    }, 10000);
});
