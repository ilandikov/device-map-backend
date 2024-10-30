import { listDevices } from '../list-devices';
import { mockDBScan } from '../__mocks/db';

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const { mockClient, mockMethod } = mockDBScan({
            Items: [{ id: '123' }, { id: '456' }],
            Count: 2,
            ScannedCount: 2,
        });

        const output = await listDevices(mockClient);

        expect(output).toEqual([{ id: '123' }, { id: '456' }]);

        expect(mockMethod).toHaveBeenCalledTimes(1);
        expect(mockMethod).toHaveBeenCalledWith({
            TableName: 'betaT22FinikMapsDevicesTableName',
        });
    });
});
