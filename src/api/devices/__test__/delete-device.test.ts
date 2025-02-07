import { rejectingClient, resolvingClient } from '../__mocks__/mock-devices-client';
import { deleteDevice } from '../delete-device';

describe('deleteDevice tests', () => {
    it('should report the number of deleted devices', async () => {
        const deleteDeviceInput = { id: 'deleteMe' };

        const deleteDeviceResult = await deleteDevice(resolvingClient, deleteDeviceInput);

        expect(deleteDeviceResult).toEqual({ id: 'deleteMe' });
        expect(resolvingClient.delete).toHaveBeenCalledTimes(1);
        expect(resolvingClient.delete).toHaveBeenNthCalledWith(1, 'deleteMe');
    });

    it('should throw error', async () => {
        const deleteDeviceInput = { id: 'iShouldBeRejected' };

        await expect(deleteDevice(rejectingClient, deleteDeviceInput)).rejects.toThrow(
            new Error('Could not delete from DB'),
        );
    });
});
