import createDevice from '../create-device';
import { mockDBPut, mockDBRejection } from '../__mocks__/db-client';

const testUUID = '097db828-1b33-4ba0-847e-547d53dadb58';

jest.mock('uuid', () => {
    return {
        v4: () => testUUID,
    };
});

describe('create device tests', () => {
    it('should return the created device', async () => {
        const { mockMethod, mockClient } = mockDBPut();

        const returnedDevice = await createDevice({ lat: 1.864, lon: 9.731 }, mockClient);

        expect(returnedDevice).toEqual({
            id: testUUID,
            location: {
                lat: 1.864,
                lon: 9.731,
            },
        });
        expect(mockMethod).toHaveBeenCalledTimes(1);
        expect(mockMethod).toHaveBeenCalledWith({
            TableName: 'betaT22FinikMapsDevicesTableName',
            Item: {
                id: testUUID,
                location: {
                    lat: 1.864,
                    lon: 9.731,
                },
            },
        });
    });

    it('should throw error', async () => {
        const mockClient = mockDBRejection(new Error('Could not put in DB'));

        const createDeviceCall = async () => await createDevice({ lat: 0, lon: 0 }, mockClient);

        await expect(createDeviceCall).rejects.toThrow('Could not put in DB');
    });
});
