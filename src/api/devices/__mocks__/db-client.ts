import { PutInDB } from '../create-device';

import { DBClient } from '../../clients/db-client';

export function mockDBPut() {
    const mockMethod = jest.fn();
    const mockClient: PutInDB = (putItemInput) => mockMethod(putItemInput);
    return { mockMethod, mockClient };
}

export function mockDBRejection(error: Error) {
    return () => Promise.reject(error);
}

export const resolvingClient: DBClient = {
    listDevices: () =>
        Promise.resolve([
            { id: 'i return two devices. first...', location: { lat: 1, lon: 0 } },
            { id: '...and second', location: { lat: 4, lon: 5 } },
        ]),
    createDevice: mockDBPut().mockClient,
};

export const rejectingClient: DBClient = {
    listDevices: () => Promise.reject(new Error('Could not read DB')),
    createDevice: mockDBRejection(new Error('Could not write in DB')),
};
