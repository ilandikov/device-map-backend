import createDevice from '../create-device';
import { CreateDeviceInput } from '../devices-types';

describe('createDevice tests', () => {
    it('should throw error and report called object', async () => {
        const createDeviceInput: CreateDeviceInput = { createDevice: true };

        await expect(createDevice(createDeviceInput)).rejects.toThrow(
            `Not implemented. Received input: ${JSON.stringify(createDeviceInput)}`,
        );
    });
});
