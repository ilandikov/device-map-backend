import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { listDevices } from '../list-devices';
import { mockDBScan } from '../__mocks/db';

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const scanOutput: DocumentClient.ScanOutput = {
            Items: [{ id: '123' }, { id: '456' }],
        };

        const { mockClient, mockMethod } = mockDBScan(scanOutput);

        const output = await listDevices(mockClient);

        expect(output).toEqual([{ id: '123' }, { id: '456' }]);

        expect(mockMethod).toHaveBeenCalledTimes(1);
        expect(mockMethod).toHaveBeenCalledWith({
            TableName: 'betaT22FinikMapsDevicesTableName',
        });
    });
});
