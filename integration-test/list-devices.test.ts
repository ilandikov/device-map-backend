import { sendAppSyncRequest } from './app-sync-helpers';
import { testUser } from './cognito-helpers';
import { listDevicesQuery } from './query';

describe('list devices - integration', () => {
    it('should answer to a list devices query from a user', async () => {
        const response = await sendAppSyncRequest({
            query: listDevicesQuery,
            input: {},
            user: testUser,
        });

        expect(response.errors).toBe(undefined);
        expect(response.data.T22ListDevices.devices).toBeTruthy();
        expect(response.data.T22ListDevices.devices.length).toBeGreaterThan(0);
        expect(response.data.T22ListDevices.devices.length).toEqual(response.data.T22ListDevices.count);
    });

    it('should answer to a list devices query from an anonymous', async () => {
        const response = await sendAppSyncRequest({
            query: listDevicesQuery,
            input: {},
            user: testUser,
        });

        expect(response.errors).toBe(undefined);
        expect(response.data.T22ListDevices.devices).toBeTruthy();
        expect(response.data.T22ListDevices.devices.length).toBeGreaterThan(0);
        expect(response.data.T22ListDevices.devices.length).toEqual(response.data.T22ListDevices.count);
    });
});
