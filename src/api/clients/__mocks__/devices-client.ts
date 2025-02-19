import { DevicesClient } from '../devices-client';

// TODO add types to these mocks and others too
export const resolvingDevicesClient: DevicesClient = {
    list: jest.fn().mockImplementation(() =>
        Promise.resolve({
            devices: [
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
            ],
            count: 2,
        }),
    ),
    create: jest.fn().mockImplementation((_) => Promise.resolve()),
    approve: jest.fn().mockImplementation((id, lastUpdate) => Promise.resolve({ id, lastUpdate })),
    delete: jest.fn().mockImplementation((_) => Promise.resolve()),
    get: jest.fn().mockImplementation(() =>
        Promise.resolve({
            id: 'from-get-device',
            createdDate: 1736957513373,
            creatorID: 'user-for-get-device',
            location: { lat: 7, lon: 4 },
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
