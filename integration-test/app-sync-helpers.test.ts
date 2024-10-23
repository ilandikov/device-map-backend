import { HttpRequest } from '@smithy/protocol-http';
import { sendAppSyncRequest, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

describe('AppSync helpers tests', () => {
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

    it('should answer to a get device query', async () => {
        const getDeviceQuery = `query GetDevice($input: GetDeviceInput!) {
            getDevice(input: $input) {
                ... on Terminal {
                    id
                }
            }
        }`;

        const getDeviceRequest = {
            query: getDeviceQuery,
            variables: {
                input: {
                    id: 0,
                },
            },
        };
        const response = await sendAppSyncRequestAsTestUser(getDeviceRequest);

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    data: null,
                    errorInfo: null,
                    errorType: 'Error',
                    locations: [
                        {
                            column: 13,
                            line: 2,
                            sourceName: null,
                        },
                    ],
                    message: 'Unsupported action.',
                    path: ['getDevice'],
                },
            ],
        });
    });
});
