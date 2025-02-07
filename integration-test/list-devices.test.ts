import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { listDevicesRequest } from './query';
import { testUser } from './cognito-helpers';

describe('list devices - integration', () => {
    it('should answer to a list devices query from a user', async () => {
        const response = await sendAppSyncRequestAsTestUser(listDevicesRequest, testUser);

        expect(response.errors).toBe(undefined);
        expect(response.data.T22ListDevices.devices).toBeTruthy();
        expect(response.data.T22ListDevices.devices.length).toBeGreaterThan(0);
        expect(response.data.T22ListDevices.devices.length).toEqual(response.data.T22ListDevices.count);
    });

    it('should answer to a list devices query from an anonymous', async () => {
        const response = await sendAppSyncRequestAsAnonymous(listDevicesRequest);

        expect(response.errors).toBe(undefined);
        expect(response.data.T22ListDevices.devices).toBeTruthy();
        expect(response.data.T22ListDevices.devices.length).toBeGreaterThan(0);
        expect(response.data.T22ListDevices.devices.length).toEqual(response.data.T22ListDevices.count);
    });
});
