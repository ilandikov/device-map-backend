import createDevice from '../create-device';
import { rejectingClient, resolvingClient } from '../__mocks__/dynamo-db';

jest.mock('uuid', () => ({
    v4: () => 'mocked id from uuid.v4()',
}));

describe('create device tests', () => {
    it('should return the created device', async () => {
        const deviceInput = {
            location: { lat: 1.864, lon: 9.731 },
        };

        const returnedDevice = await createDevice(resolvingClient, deviceInput);

        expect(returnedDevice).toEqual({
            device: {
                id: 'mocked id from uuid.v4()',
                location: {
                    lat: 1.864,
                    lon: 9.731,
                },
            },
        });
    });

    it('should throw error', async () => {
        const deviceInput = {
            location: { lat: 0, lon: 0 },
        };

        const createDeviceCall = async () => await createDevice(rejectingClient, deviceInput);

        await expect(createDeviceCall).rejects.toThrow('Could not write in DB');
    });
});
