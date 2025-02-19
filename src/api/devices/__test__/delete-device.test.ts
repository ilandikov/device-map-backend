import { T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/mock-devices-client';
import { deleteDevice } from '../delete-device';
import { testIdentity } from './testHelpers';

describe('deleteDevice tests', () => {
    beforeAll(() => {
        jest.useFakeTimers().setSystemTime(new Date(15318936795672));
    });

    afterAll(() => {
        jest.useRealTimers();
    });

    it('should report the number of deleted devices', async () => {
        const deleteDeviceInput = { id: 'deleteMe' };

        const deleteDeviceResult = await deleteDevice(resolvingDevicesClient, deleteDeviceInput, testIdentity);

        expect(deleteDeviceResult).toEqual<T22DeleteDeviceResponse>({ id: 'deleteMe' });
        expect(resolvingDevicesClient.delete).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.delete).toHaveBeenNthCalledWith(
            1,
            'deleteMe',
            15318936795672,
            'd63b43e5-b1d7-4574-b612-bb692135b820',
        );
    });

    it('should throw error', async () => {
        const deleteDeviceInput = { id: 'iShouldBeRejected' };

        await expect(deleteDevice(rejectingDevicesClient, deleteDeviceInput, testIdentity)).rejects.toThrow(
            new Error('Could not delete device in DB'),
        );
    });
});
