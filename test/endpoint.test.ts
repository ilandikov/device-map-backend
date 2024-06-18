import { HttpRequest } from '@smithy/protocol-http';
import { sendGraphQLRequestAsUser, signHttpRequestByUser } from './cognito-helpers';

const endpoint = 'https://dqelwp6fsbhxhip2nizdaiy4ne.appsync-api.us-west-2.amazonaws.com/graphql';

export interface User {
    username: string;
    password: string;
}

describe('endpoint tests', () => {
    const user: User = {
        username: '8qzli5ph46@mailcurity.com',
        password: 'QWEasd123$',
    };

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

        const response = await sendGraphQLRequestAsUser(helloWorldQuery, user);

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Permission denied' }],
        });
    }, 10000);

    it('should reject a bad GraphQL query', async () => {
        const badQuery = 'thisIsNotAQuery!!!';

        const response = await sendGraphQLRequestAsUser(badQuery, user);

        expect(response).toEqual({
            errors: [{ errorType: 'MalformedHttpRequestException', message: 'Unable to parse GraphQL query.' }],
        });
    }, 10000);
});
