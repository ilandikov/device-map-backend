import { T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';
import { deleteDevice } from '../delete-device';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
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

        const deleteDeviceResult = await deleteDevice(
            resolvingDevicesClient,
            deleteDeviceInput,
            testIdentity,
            resolvingEventsClient,
        );

        expect(deleteDeviceResult).toEqual<T22DeleteDeviceResponse>({ id: 'deleteMe' });
        expect(resolvingEventsClient.deleteDevice).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.deleteDevice).toHaveBeenNthCalledWith(
            1,
            'deleteMe',
            15318936795672,
            'd63b43e5-b1d7-4574-b612-bb692135b820',
        );
    });

    it('should throw error', async () => {
        const deleteDeviceInput = { id: 'iShouldBeRejected' };

        await expect(
            deleteDevice(rejectingDevicesClient, deleteDeviceInput, testIdentity, rejectingEventsClient),
        ).rejects.toThrow(new Error('Could not create DELETE DEVICE event'));
    });
});
