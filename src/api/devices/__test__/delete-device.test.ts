import deleteDevice from '../delete-device';
import { resolvingClient } from '../__mocks__/dynamo-db';

describe('deleteDevice tests', () => {
    it('should report the number of deleted devices', async () => {
        const deleteDeviceInput = { id: 'deleteMe' };

        const deleteDeviceResult = await deleteDevice(resolvingClient, deleteDeviceInput);

        expect(deleteDeviceResult).toEqual(1);
    });
});
