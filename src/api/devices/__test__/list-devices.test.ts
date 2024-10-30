import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { ScanFromDB, listDevices } from '../list-devices';

function mockScanFromDBClient(scanOutput: DocumentClient.ScanOutput) {
    const mockScanFromDBMethod = jest.fn();
    const mockScanFromDB: ScanFromDB = (scanInput) => {
        mockScanFromDBMethod(scanInput);
        return Promise.resolve(scanOutput) as any;
    };
    return { mockScanFromDB, mockScanFromDBMethod };
}

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const scanOutput: DocumentClient.ScanOutput = {
            Items: [{ id: '123' }, { id: '456' }],
        };

        const { mockScanFromDB, mockScanFromDBMethod } = mockScanFromDBClient(scanOutput);

        const output = await listDevices(mockScanFromDB);

        expect(output).toEqual([{ id: '123' }, { id: '456' }]);

        expect(mockScanFromDBMethod).toHaveBeenCalledTimes(1);
        expect(mockScanFromDBMethod).toHaveBeenCalledWith({
            TableName: 'betaT22FinikMapsDevicesTableName',
        });
    });
});
