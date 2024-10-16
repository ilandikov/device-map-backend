import { User, sendGraphQLRequestAsUser } from './cognito-helpers';

const testUser: User = {
    username: '8qzli5ph46@mailcurity.com',
    password: 'QWEasd123$',
};

describe('create device - integration', () => {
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

        const testTerminalData = {
            deviceType: 'Terminal',
            location: {
                lat: 0,
                lon: 0,
            },
            userLocation: {
                lat: 0,
                lon: 0,
            },
        };

        const response = await sendGraphQLRequestAsUser(
            {
                query: createDeviceQuery,
                variables: {
                    input: testTerminalData,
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
                    message: `Not implemented. Received input: ${JSON.stringify(testTerminalData)}`,
                    path: ['createDevice'],
                },
            ],
        });
    });
});
