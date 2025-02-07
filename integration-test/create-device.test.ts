import { createDeviceMutation } from './query';
import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const testStartTime = Date.now();

        const response = await sendAppSyncRequestAsTestUser({
            query: createDeviceMutation,
            variables: { input: { location: { lat: 12.65432, lon: 8.860304 } } },
        });

        const device = response.data.T22CreateDevice.device;
        expect(device.createdDate).toBeGreaterThan(testStartTime);
        expect(device.lastUpdate).toEqual(device.createdDate);
        expect(device.id).toBeTruthy();
        expect(device.location).toEqual({ lat: 12.65432, lon: 8.860304 });
        expect(device.creatorID).toEqual('6c79b870-dda5-4fbf-95c8-51b900a39f28');
        expect(device.approvals).toEqual(0);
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
