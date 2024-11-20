import { T22Device } from '@mancho-school-t22/graphql-types';
import { PutInDB } from '../create-device';

export function mockDBScan(scanOutput: T22Device[]): () => Promise<T22Device[]> {
    return () => Promise.resolve(scanOutput);
}

export function mockDBPut() {
    const mockMethod = jest.fn();
    const mockClient: PutInDB = (putItemInput) => mockMethod(putItemInput);
    return { mockMethod, mockClient };
}

export function mockDBRejection(error: Error) {
    return () => Promise.reject(error);
}
