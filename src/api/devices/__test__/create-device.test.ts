import createDevice from '../create-device';
import { rejectingClient, resolvingClient } from '../__mocks__/db-client';

jest.mock('uuid', () => ({
    v4: () => '097db828-1b33-4ba0-847e-547d53dadb58',
}));

describe('create device tests', () => {
    it('should return the created device', async () => {
        const returnedDevice = await createDevice(resolvingClient, { lat: 1.864, lon: 9.731 });

        expect(returnedDevice).toEqual({
            id: '097db828-1b33-4ba0-847e-547d53dadb58',
            location: {
                lat: 1.864,
                lon: 9.731,
            },
        });
    });

    it('should throw error', async () => {
        const createDeviceCall = async () => await createDevice(rejectingClient, { lat: 0, lon: 0 });

        await expect(createDeviceCall).rejects.toThrow('Could not write in DB');
    });
});
