import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { deleteDeviceMutation, listDevicesRequest } from './query';
import { sendAppSyncRequest } from './app-sync-helpers';
import { testUser } from './cognito-helpers';

async function getDevicesFromDB(): Promise<T22ListDevicesResponse> {
    const response = await sendAppSyncRequest(listDevicesRequest, {});

    expect(response.data.T22ListDevices).toBeTruthy();
    return response.data.T22ListDevices;
}

describe('delete device - integration', () => {
    it('should delete a device', async () => {
        const devicesBeforeDeletion = await getDevicesFromDB();
        expect(devicesBeforeDeletion.count).toBeGreaterThan(0);

        const randomIndex = Math.floor(Math.random() * devicesBeforeDeletion.devices.length);
        const deviceToDelete = devicesBeforeDeletion.devices[randomIndex];

        const response = await sendAppSyncRequest(
            {
                query: deleteDeviceMutation,
                variables: { input: { id: deviceToDelete.id } },
                user: testUser,
            },
            {},
        );

        expect(response.data.T22DeleteDevice).toBeTruthy();
        expect(response.data.T22DeleteDevice.id).toEqual(deviceToDelete.id);

        const devicesAfterDeletion = await getDevicesFromDB();
        expect(devicesAfterDeletion.devices.filter((device) => device.id === deviceToDelete.id).length).toBe(0);

        expect(devicesAfterDeletion.count).toEqual(devicesBeforeDeletion.count - 1);
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequest(
            {
                query: deleteDeviceMutation,
                variables: { input: { id: 'this should not be authorised' } },
                user: null,
            },
            {},
        );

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
