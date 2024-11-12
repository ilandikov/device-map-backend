import { createDeviceQuery, listDevicesRequest } from './query';
import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

async function countAllDevicesInDB(): Promise<number> {
    const response = await sendAppSyncRequestAsTestUser(listDevicesRequest);

    expect(response.data.T22ListDevices).toBeTruthy();
    return response.data.T22ListDevices.length;
}

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const storedDevicesBeforeCreation = await countAllDevicesInDB();

        const response = await sendAppSyncRequestAsTestUser({
            query: createDeviceQuery,
            variables: { lat: 12.65432, lon: 8.860304 },
        });

        expect(response.data.T22CreateDevice.id).toBeTruthy();
        expect(response.data.T22CreateDevice.location).toEqual({ lat: 12.65432, lon: 8.860304 });

        const storedDevicesAfterCreation = await countAllDevicesInDB();
        expect(storedDevicesAfterCreation).toEqual(storedDevicesBeforeCreation + 1);
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequestAsAnonymous({
            query: createDeviceQuery,
            variables: { lat: 12.65432, lon: 8.860304 },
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
