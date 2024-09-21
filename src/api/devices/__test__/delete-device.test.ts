import deleteDevice from '../delete-device';
import { DeleteDeviceInput } from '../devices-types';

describe('deleteDevice tests', () => {
    it('should throw error and report called object', async () => {
        const deleteDeviceInput: DeleteDeviceInput = { createDevice: true };

        await expect(deleteDevice(deleteDeviceInput)).rejects.toThrow(
            `Not implemented. Received input: ${JSON.stringify(deleteDeviceInput)}`,
        );
    });
});
