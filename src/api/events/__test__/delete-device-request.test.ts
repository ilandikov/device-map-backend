import { T22DeleteDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
import { deleteDeviceRequest } from '../delete-device-request';
import { testIdentity } from '../../devices/__test__/testHelpers';

beforeEach(() => {
    jest.clearAllMocks();
});

describe('deleteDeviceRequest tests', () => {
    const deleteDeviceInput = {
        id: 'deleteMe',
    };

    it('should report the id of the delete devices', async () => {
        const deleteDeviceResult = await deleteDeviceRequest(resolvingEventsClient, deleteDeviceInput, testIdentity);

        expect(deleteDeviceResult).toEqual<T22DeleteDeviceRequestResponse>({ id: 'deleteMe' });
        expect(resolvingEventsClient.deleteDevice).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.deleteDevice).toHaveBeenNthCalledWith(
            1,
            'deleteMe',
            'd63b43e5-b1d7-4574-b612-bb692135b820',
        );
    });

    it('should throw error', async () => {
        await expect(deleteDeviceRequest(rejectingEventsClient, deleteDeviceInput, testIdentity)).rejects.toThrow(
            new Error('Could not create DELETE DEVICE event'),
        );
    });
});
