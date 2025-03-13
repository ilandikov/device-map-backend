import { T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
import { deleteDevice } from '../delete-device';
import { resolvingDevicesClient } from '../../clients/__mocks__/devices-client';
import { testIdentity } from './testHelpers';

beforeEach(() => {
    jest.clearAllMocks();
});

describe('deleteDevice tests', () => {
    const deleteDeviceInput = {
        id: 'deleteMe',
    };

    it('should report the delete device id', async () => {
        const deleteDeviceResult = await deleteDevice(
            resolvingDevicesClient,
            resolvingEventsClient,
            deleteDeviceInput,
            testIdentity,
        );

        expect(deleteDeviceResult).toEqual<T22DeleteDeviceResponse>({ id: 'deleteMe' });
        expect(resolvingEventsClient.deleteDevice).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.deleteDevice).toHaveBeenNthCalledWith(
            1,
            'deleteMe',
            'd63b43e5-b1d7-4574-b612-bb692135b820',
        );

        expect(resolvingDevicesClient.delete).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.delete).toHaveBeenCalledWith('deleteMe');
    });

    it('should throw error', async () => {
        const call = deleteDevice(resolvingDevicesClient, rejectingEventsClient, deleteDeviceInput, testIdentity);

        await expect(call).rejects.toThrow(new Error('Could not create DELETE DEVICE event'));
    });
});
