import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { listDevicesRequest } from './query';

describe('list devices - integration', () => {
    it('should answer to a list devices query from a user', async () => {
        const response = await sendAppSyncRequestAsTestUser(listDevicesRequest);

        expect(response.errors).toBe(undefined);
        expect(response.data.T22ListDevices).toBeTruthy();
        expect(response.data.T22ListDevices.length).toBeGreaterThan(0);
    });

    it('should answer to a list devices query from an anonymous', async () => {
        const response = await sendAppSyncRequestAsAnonymous(listDevicesRequest);

        expect(response.errors).toBe(undefined);
        expect(response.data.T22ListDevices).toBeTruthy();
        expect(response.data.T22ListDevices.length).toBeGreaterThan(0);
    });
});
