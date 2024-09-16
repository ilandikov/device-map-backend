import { HttpRequest } from '@smithy/protocol-http';
import { User, sendAppSyncRequest, sendGraphQLRequestAsUser, signHttpRequestByUser } from './cognito-helpers';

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
        const request = new HttpRequest({
            path: '/somePath',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                host: 'www.myHost.com',
            },
            body: 'bodyData',
        });

        const signedRequest = await signHttpRequestByUser(request, testUser);

        expect(signedRequest.method).toEqual('POST');
        expect(signedRequest.path).toEqual('/somePath');
        expect(signedRequest.body).toEqual('bodyData');
        expect(signedRequest.headers['host']).toEqual('www.myHost.com');

        // This part is dynamic so we cannot test exact values
        expect(signedRequest.headers['authorization']).not.toBeUndefined();
        expect(signedRequest.headers['x-amz-content-sha256']).not.toBeUndefined();
        expect(signedRequest.headers['x-amz-date']).not.toBeUndefined();
        expect(signedRequest.headers['x-amz-security-token']).not.toBeUndefined();
    });

    it('should reject a query with non existent API', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        const response = await sendGraphQLRequestAsUser({ query: helloWorldQuery }, testUser);

        expect(response).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Permission denied' }],
        });
    });

    it('should reject a bad query', async () => {
        const badQuery = 'thisIsNotAQuery!!!';

        const response = await sendGraphQLRequestAsUser({ query: badQuery }, testUser);

        expect(response).toEqual({
            errors: [{ errorType: 'MalformedHttpRequestException', message: 'Unable to parse GraphQL query.' }],
        });
    });

    it('should answer to a create device query', async () => {
        const locationFields = '{lat lon}';
        const userFields = `{
            id
            groupName
            joinDate
            status
            username
            email
            phoneNumber
            avatar
            point
            __typename
        }`;
        const terminalFields = `{address
            approvalsCount
            id
            location ${locationFields}
            notes
            organization
            registrationDate
            status
            user ${userFields}
            __typename
            }`;
        const createDeviceQuery = `mutation CreateDevice($input: CreateDeviceInput!) {
        createDevice(input: $input) {
            ... on Terminal ${terminalFields}
    }
        }`;

        const response = await sendGraphQLRequestAsUser(
            {
                query: createDeviceQuery,
                variables: {
                    input: {
                        deviceType: 'Terminal',
                        location: {
                            lat: 0,
                            lon: 0,
                        },
                        userLocation: {
                            lat: 0,
                            lon: 0,
                        },
                    },
                },
            },
            testUser,
        );

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    data: null,
                    errorInfo: null,
                    errorType: 'Error',
                    locations: [
                        {
                            column: 9,
                            line: 2,
                            sourceName: null,
                        },
                    ],
                    message: 'DEVICES_TABLE_NAME environment variable must be provided.',
                    path: ['createDevice'],
                },
            ],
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
        const response = await sendGraphQLRequestAsUser(getDeviceRequest, testUser);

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
                    message: 'DEVICES_TABLE_NAME environment variable must be provided.',
                    path: ['getDevice'],
                },
            ],
        });
    });
});
