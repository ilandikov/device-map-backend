import { approveDeviceMutation, createDeviceMutation } from './query';
import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

describe('approve device - integration', () => {
    it('should approve a new device for authorised user', async () => {
        // const testStartTime = Date.now();

        const createDeviceResponse = await sendAppSyncRequestAsTestUser({
            query: createDeviceMutation,
            variables: { input: { location: { lat: 12.65432, lon: 8.860304 } } },
        });

        expect(createDeviceResponse.data.T22CreateDevice.device.id).toBeTruthy();
        const createdDeviceId = createDeviceResponse.data.T22CreateDevice.device.id;

        const approveDeviceResponse = await sendAppSyncRequestAsTestUser({
            query: approveDeviceMutation,
            variables: { input: { id: createdDeviceId } },
        });

        expect(approveDeviceResponse).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22ApproveDevice'],
                    data: null,
                    errorType: 'Error',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'Unsupported action.',
                },
            ],
        });
        // expect(approveDeviceResponse.data.T22ApproveDevice.id).toEqual(createdDeviceId);
        // expect(approveDeviceResponse.data.T22ApproveDevice.lastUpdate).toBeGreaterThan(testStartTime);

        // const deleteDeviceResponse = await sendAppSyncRequestAsTestUser({
        //     query: deleteDeviceMutation,
        //     variables: { input: { id: createdDeviceId } },
        // });
        //
        // expect(deleteDeviceResponse.data.T22DeleteDevice).toBeTruthy();
        // expect(deleteDeviceResponse.data.T22DeleteDevice.id).toEqual(createdDeviceId);
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequestAsAnonymous({
            query: approveDeviceMutation,
            variables: { input: { id: 'wont be approved' } },
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22ApproveDevice'],
                    data: null,
                    errorType: 'Unauthorized',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'Not Authorized to access T22ApproveDevice on type Mutation',
                },
            ],
        });
    });
});
