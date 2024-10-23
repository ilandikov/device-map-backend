import { DevicesGQL } from '../graphql';
import { createDeviceQuery } from './query';
import { sendAppSyncRequestAsTestUser } from './app-sync-helpers';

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

        const response = await sendAppSyncRequestAsTestUser({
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
