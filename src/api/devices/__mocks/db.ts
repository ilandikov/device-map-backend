import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { ScanFromDB } from '../list-devices';

export function mockScanFromDBClient(scanOutput: DocumentClient.ScanOutput) {
    const mockScanFromDBMethod = jest.fn();
    const mockScanFromDB: ScanFromDB = (scanInput) => {
        mockScanFromDBMethod(scanInput);
        return Promise.resolve(scanOutput) as any;
    };
    return { mockScanFromDB, mockScanFromDBMethod };
}
