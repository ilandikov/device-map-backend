import { DBClient } from '../../clients/dynamo-db';

export const resolvingClient: DBClient = {
    listDevices: () =>
        Promise.resolve({
            devices: [
                {
                    id: 'i return two devices. first...',
                    createdDate: '1736957513373',
                    creatorID: 'i created the first device',
                    location: { lat: 1, lon: 0 },
                },
                {
                    id: '...and second',
                    createdDate: '1778413427458',
                    creatorID: 'i created the second device',
                    location: { lat: 4, lon: 5 },
                },
            ],
            count: 2,
        }),
    createDevice: (_) => Promise.resolve(null),
    approveDevice: jest.fn().mockImplementation((id, lastUpdate) => Promise.resolve({ id, lastUpdate })),
    deleteDevice: (_) => Promise.resolve(null),
    createApproveDeviceEvent: jest.fn().mockImplementation(() => Promise.resolve()),
};

export const rejectingClient: DBClient = {
    listDevices: () => Promise.reject(new Error('Could not read DB')),
    createDevice: () => Promise.reject(new Error('Could not write in DB')),
    approveDevice: () => Promise.reject(new Error('Could not update devices table')),
    deleteDevice: () => Promise.reject(new Error('Could not delete from DB')),
    createApproveDeviceEvent: () => Promise.reject(new Error('Could not write in device events table')),
};
