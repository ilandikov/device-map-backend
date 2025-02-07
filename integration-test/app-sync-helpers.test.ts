import { HttpRequest } from '@smithy/protocol-http';
import { sendAppSyncRequest, sendAppSyncRequestAsAnonymous, sendHttpRequest } from './app-sync-helpers';
import { testUser } from './cognito-helpers';

describe('AppSync helpers tests - basic request', () => {
    it('should reject a request without authorization header', async () => {
        const withoutAuthHeader = new HttpRequest({
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: 'query' }),
        });

        const response = await sendHttpRequest(withoutAuthHeader);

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

        const response = await sendAppSyncRequest(
            { query: helloWorldQuery, variables: { input: {} }, user: testUser },
            {},
        );

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Permission denied' }],
        });
    });

    it('should reject request without query field', async () => {
        const badQuery = 'thisIsNotAQuery!!!';

        const response = await sendAppSyncRequest({ query: badQuery, variables: { input: {} }, user: testUser }, {});

        expect(response).toEqual({
            errors: [{ errorType: 'MalformedHttpRequestException', message: 'Unable to parse GraphQL query.' }],
        });
    });
});

describe('AppSync helpers tests - anonymous user', () => {
    it('should reject a query with non existent resolver', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        // @ts-expect-error
        const response = await sendAppSyncRequestAsAnonymous({ query: helloWorldQuery });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: null,
                    locations: [
                        {
                            column: 7,
                            line: 3,
                            sourceName: null,
                        },
                    ],
                    message:
                        "Validation error of type FieldUndefined: Field 'hello' in type 'Query' is undefined @ 'hello'",
                },
            ],
        });
    });

    it('should reject request without query field', async () => {
        const badQuery = 'thisIsNotAQuery!!!';

        // @ts-expect-error
        const response = await sendAppSyncRequestAsAnonymous({ query: badQuery });

        expect(response).toEqual({
            errors: [{ errorType: 'MalformedHttpRequestException', message: 'Unable to parse GraphQL query.' }],
        });
    });
});
