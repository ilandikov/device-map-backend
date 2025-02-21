import { DevicesClient } from '../devices-client';

export const resolvingDevicesClient: jest.Mocked<DevicesClient> = {
    list: jest.fn(() =>
        Promise.resolve([
            {
                id: 'i return two devices. first...',
                createdDate: 1736957513373,
                creatorID: 'i created the first device',
                location: { lat: 1, lon: 0 },
            },
            {
                id: '...and second',
                createdDate: 1778413427458,
                creatorID: 'i created the second device',
                location: { lat: 4, lon: 5 },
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
            creatorID: 'user-for-get-device',
            location: { lat: 7, lon: 4 },
        }),
    ),
};

export const rejectingDevicesClient: jest.Mocked<DevicesClient> = {
    list: jest.fn(() => Promise.reject(new Error('Could not read devices from DB'))),
    create: jest.fn((_) => Promise.reject(new Error('Could not create device in DB'))),
    approve: jest.fn((_, __, ___) => Promise.reject(new Error('Could not approve device in DB'))),
    delete: jest.fn((_, __, ___) => Promise.reject(new Error('Could not delete device in DB'))),
    get: jest.fn((_) => Promise.reject(new Error('Could not get device from DB'))),
};
