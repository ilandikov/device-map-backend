import { DevicesGQL } from '../graphql';
import { sendGraphQLRequestAsTestUser } from './cognito-helpers';
import { createDeviceQuery } from './query';

describe('create device - integration', () => {
    it('should answer to a create device query', async () => {
        const testTerminalData: DevicesGQL.CreateDeviceInput = {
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

        const response = await sendGraphQLRequestAsTestUser({
            query: createDeviceQuery,
            variables: {
                input: testTerminalData,
            },
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    locations: null,
                    message:
                        "Cannot return null for non-nullable type: 'DeviceUnion' within parent 'Mutation' (/createDevice)",
                    path: ['createDevice'],
                },
            ],
        });
    });
});
