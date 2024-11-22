import deleteDevice from '../delete-device';
import { rejectingClient, resolvingClient } from '../__mocks__/dynamo-db';

describe('deleteDevice tests', () => {
    it('should report the number of deleted devices', async () => {
        const deleteDeviceInput = { id: 'deleteMe' };

        const deleteDeviceResult = await deleteDevice(resolvingClient, deleteDeviceInput);

        expect(deleteDeviceResult).toEqual({ id: 'deleteMe' });
    });

    it('should throw error', async () => {
        const deleteDeviceInput = { id: 'iShouldBeRejected' };

        await expect(deleteDevice(rejectingClient, deleteDeviceInput)).rejects.toThrow(
            new Error('Could not delete from DB'),
        );
    });
});
