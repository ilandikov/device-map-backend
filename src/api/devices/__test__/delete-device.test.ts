import deleteDevice from '../delete-device';

describe('deleteDevice tests', () => {
    it('should throw error and report called object', async () => {
        const deleteDeviceInput = { createDevice: true };

        await expect(deleteDevice(deleteDeviceInput)).rejects.toThrow(
            `Not implemented. Received input: ${JSON.stringify(deleteDeviceInput)}`,
        );
    });
});
