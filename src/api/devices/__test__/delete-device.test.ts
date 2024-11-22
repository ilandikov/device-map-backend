import deleteDevice from '../delete-device';
import { resolvingClient } from '../__mocks__/dynamo-db';

describe('deleteDevice tests', () => {
    it('should throw error and report called object', async () => {
        const deleteDeviceInput = { createDevice: true };

        await expect(deleteDevice(resolvingClient, deleteDeviceInput)).rejects.toThrow(
            `Not implemented. Received input: ${JSON.stringify(deleteDeviceInput)}`,
        );
    });
});
