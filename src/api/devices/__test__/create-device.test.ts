import createDevice from '../create-device';
import { rejectingClient, resolvingClient } from '../__mocks__/db-client';

const testUUID = '097db828-1b33-4ba0-847e-547d53dadb58';

jest.mock('uuid', () => {
    return {
        v4: () => testUUID,
    };
});

describe('create device tests', () => {
    it('should return the created device', async () => {
        const returnedDevice = await createDevice({ lat: 1.864, lon: 9.731 }, resolvingClient);

        expect(returnedDevice).toEqual({
            id: '097db828-1b33-4ba0-847e-547d53dadb58',
            location: {
                lat: 1.864,
                lon: 9.731,
            },
        });
    });

    it('should throw error', async () => {
        const createDeviceCall = async () => await createDevice({ lat: 0, lon: 0 }, rejectingClient);

        await expect(createDeviceCall).rejects.toThrow('Could not write in DB');
    });
});
