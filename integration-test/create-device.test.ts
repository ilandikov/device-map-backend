import { createDeviceMutation, listDevicesOnlyCountRequest } from './query';
import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

async function countAllDevicesInDB(): Promise<number> {
    const response = await sendAppSyncRequestAsTestUser(listDevicesOnlyCountRequest);

    expect(response.data.T22ListDevices.count).toBeTruthy();
    return response.data.T22ListDevices.count;
}

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const testStartTime = Date.now();

        const storedDevicesBeforeCreation = await countAllDevicesInDB();

        const response = await sendAppSyncRequestAsTestUser({
            query: createDeviceMutation,
            variables: { input: { location: { lat: 12.65432, lon: 8.860304 } } },
        });

        expect(response.data.T22CreateDevice.device.id).toBeTruthy();
        expect(response.data.T22CreateDevice.device.location).toEqual({ lat: 12.65432, lon: 8.860304 });
        expect(response.data.T22CreateDevice.device.creatorID).toEqual('6c79b870-dda5-4fbf-95c8-51b900a39f28');
        expect(response.data.T22CreateDevice.device.createdDate).toBeGreaterThan(testStartTime);
        expect(response.data.T22CreateDevice.device.approvals).toEqual(0);
        expect(response.data.T22CreateDevice.device.lastUpdate).toEqual(
            response.data.T22CreateDevice.device.createdDate,
        );

        const storedDevicesAfterCreation = await countAllDevicesInDB();
        expect(storedDevicesAfterCreation).toEqual(storedDevicesBeforeCreation + 1);
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequestAsAnonymous({
            query: createDeviceMutation,
            variables: { input: { location: { lat: 12.65432, lon: 8.860304 } } },
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22CreateDevice'],
                    data: null,
                    errorType: 'Unauthorized',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'Not Authorized to access T22CreateDevice on type Mutation',
                },
            ],
        });
    });
});
