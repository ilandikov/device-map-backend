import { createDeviceMutation, deleteDeviceMutation } from './query';
import { sendAppSyncRequest } from './app-sync-helpers';
import { anotherTestUser, testUser } from './cognito-helpers';

describe('delete device - integration', () => {
    it('should delete a device', async () => {
        const createDeviceResponse = await sendAppSyncRequest({
            query: createDeviceMutation,
            input: { location: { lat: 12.65432, lon: 8.860304 } },
            user: testUser,
        });

        const idToDelete = createDeviceResponse.data.T22CreateDevice.device.id;

        const responseOfDeleteFromNotCreator = await sendAppSyncRequest({
            query: deleteDeviceMutation,
            input: { id: idToDelete },
            user: anotherTestUser,
        });

        expect(responseOfDeleteFromNotCreator.data.T22DeleteDevice).toBeTruthy();
        expect(responseOfDeleteFromNotCreator.data.T22DeleteDevice.id).toBeTruthy();

        const responseOfDeleteFromCreator = await sendAppSyncRequest({
            query: deleteDeviceMutation,
            input: { id: idToDelete },
            user: testUser,
        });

        expect(responseOfDeleteFromCreator).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22DeleteDevice'],
                    data: null,
                    errorType: 'ConditionalCheckFailedException',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'The conditional request failed',
                },
            ],
        });

        const responseOfSecondDeleteFromCreator = await sendAppSyncRequest({
            query: deleteDeviceMutation,
            input: { id: idToDelete },
            user: testUser,
        });

        expect(responseOfSecondDeleteFromCreator).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22DeleteDevice'],
                    data: null,
                    errorType: 'ConditionalCheckFailedException',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'The conditional request failed',
                },
            ],
        });
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequest({
            query: deleteDeviceMutation,
            input: { id: 'this should not be authorised' },
            user: null,
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22DeleteDevice'],
                    data: null,
                    errorType: 'Unauthorized',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'Not Authorized to access T22DeleteDevice on type Mutation',
                },
            ],
        });
    });
});
