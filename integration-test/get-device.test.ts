import { sendAppSyncRequest } from './app-sync-helpers';
import { testUser } from './cognito-helpers';

describe('get device - integration', () => {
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
            user: testUser,
        };
        const response = await sendAppSyncRequest(getDeviceRequest, {});

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    locations: null,
                    message:
                        "Cannot return null for non-nullable type: 'DeviceUnion' within parent 'Query' (/getDevice)",
                    path: ['getDevice'],
                },
            ],
        });
    });
});
