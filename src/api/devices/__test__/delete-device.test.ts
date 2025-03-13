import { T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { deleteDevice } from '../delete-device';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';

beforeEach(() => {
    jest.clearAllMocks();
});

describe('deleteDevice tests', () => {
    const deleteDeviceInput = {
        id: 'deleteMe',
    };

    it('should report the delete device id', async () => {
        const deleteDeviceResult = await deleteDevice(resolvingDevicesClient, deleteDeviceInput);

        expect(deleteDeviceResult).toEqual<T22DeleteDeviceResponse>({ id: 'deleteMe' });

        expect(resolvingDevicesClient.delete).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.delete).toHaveBeenCalledWith('deleteMe');
    });

    it('should throw error', async () => {
        const call = deleteDevice(rejectingDevicesClient, deleteDeviceInput);

        await expect(call).rejects.toThrow(new Error('Could not delete device in DB'));
    });
});
