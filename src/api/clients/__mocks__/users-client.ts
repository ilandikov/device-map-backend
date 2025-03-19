import { UsersClient } from '../users-client';

export const resolvingUsersClient: jest.Mocked<UsersClient> = {
    getUser: jest.fn((id) => Promise.resolve({ id, points: 100500 })),
    forDeviceApproval: {
        forDeviceApproval: jest.fn((id, points) => Promise.resolve({ id, points: 1000 + points })),
    }['forDeviceApproval'],
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user from DB')),
    forDeviceApproval: {
        forDeviceApproval: () => Promise.reject(new Error('Could not add user points')),
    }['forDeviceApproval'],
};
