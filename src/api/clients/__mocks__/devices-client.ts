import { DevicesClient } from '../devices-client';

export const resolvingDevicesClient: jest.Mocked<DevicesClient> = {
    list: jest.fn(() =>
        Promise.resolve([
            {
                id: 'i return two devices. first...',
                createdDate: 1736957513373,
                lastUpdate: 1736957516684,
                creatorID: 'i created the first device',
                location: { lat: 1, lon: 0 },
                approvals: 3,
            },
            {
                id: '...and second',
                createdDate: 1778413427458,
                lastUpdate: 1778413428569,
                creatorID: 'i created the second device',
                location: { lat: 4, lon: 5 },
                approvals: 0,
            },
            {
                id: 'i am a deleted device',
                createdDate: 1778413421156,
                lastUpdate: 1778413422267,
                creatorID: 'i created the second device',
                location: { lat: 4, lon: 5 },
                status: 'DELETED',
                approvals: 8,
            },
        ]),
    ),
    create: jest.fn((_) => Promise.resolve()),
    approve: jest.fn((_, __, ___) => Promise.resolve()),
    delete: jest.fn((_, __, ___) => Promise.resolve()),
    get: jest.fn((id) =>
        Promise.resolve({
            id,
            createdDate: 1736957513373,
            lastUpdate: 1736957513373,
            creatorID: 'user-for-get-device',
            location: { lat: 7, lon: 4 },
            approvals: 0,
        }),
    ),
};

export const rejectingDevicesClient: DevicesClient = {
    list: () => Promise.reject(new Error('Could not read devices from DB')),
    create: () => Promise.reject(new Error('Could not create device in DB')),
    approve: () => Promise.reject(new Error('Could not approve device in DB')),
    delete: () => Promise.reject(new Error('Could not delete device in DB')),
    get: () => Promise.reject(new Error('Could not get device from DB')),
};
