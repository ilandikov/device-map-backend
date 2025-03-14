import { T22DeleteDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
import { deleteDeviceRequest } from '../delete-device-request';
import { testIdentity, userIDFromTestIdentity } from '../../common/__mocks__/app-sync-identity-test-data';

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
        expect(resolvingEventsClient.deleteDevice).toHaveBeenNthCalledWith(1, 'deleteMe', userIDFromTestIdentity);
    });

    it('should throw error', async () => {
        await expect(deleteDeviceRequest(rejectingEventsClient, deleteDeviceInput, testIdentity)).rejects.toThrow(
            new Error('Could not create DELETE DEVICE event'),
        );
    });
});
