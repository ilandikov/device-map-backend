import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { ScanFromDB } from '../list-devices';
import { PutInDB } from '../create-device';

export function mockDBScan(scanOutput: DocumentClient.ScanOutput) {
    const mockMethod = jest.fn();
    const mockClient: ScanFromDB = (scanInput) => {
        mockMethod(scanInput);
        return Promise.resolve(scanOutput) as any;
    };
    return { mockClient: mockClient, mockMethod: mockMethod };
}

export function mockDBPut() {
    const mockMethod = jest.fn();
    const mockClient: PutInDB = (putItemInput) => mockMethod(putItemInput);
    return { mockMethod, mockClient };
}

export function mockDBRejection(error: Error) {
    return () => Promise.reject(error);
}
