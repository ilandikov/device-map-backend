import { listDevices } from '../list-devices';
import { mockDBRejection, mockDBScan } from '../__mocks/db';

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const mock = mockDBScan([
            { id: '123', location: { lat: 1, lon: 0 } },
            { id: '456', location: { lat: 4, lon: 5 } },
        ]);

        const output = await listDevices({ scanFromDB: mock });

        expect(output).toEqual([
            { id: '123', location: { lat: 1, lon: 0 } },
            { id: '456', location: { lat: 4, lon: 5 } },
        ]);
    });

    it('should throw error', async () => {
        const mockClient = mockDBRejection(new Error('Could not read DB'));

        const listDevicesCall = async () => await listDevices({ scanFromDB: mockClient });

        await expect(listDevicesCall).rejects.toThrow('Could not read DB');
    });
});
