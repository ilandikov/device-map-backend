import { PutInDB } from '../create-device';

export function mockDBPut() {
    const mockMethod = jest.fn();
    const mockClient: PutInDB = (putItemInput) => mockMethod(putItemInput);
    return { mockMethod, mockClient };
}

export function mockDBRejection(error: Error) {
    return () => Promise.reject(error);
}
