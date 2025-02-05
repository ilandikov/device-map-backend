import { UsersClient } from '../users-client';

export const resolvingUsersClient: UsersClient = {
    getUser: (id) => Promise.resolve({ id, points: 100500 }),
    addPointsForDeviceApproval: jest.fn(),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user')),
    addPointsForDeviceApproval: () => Promise.reject(new Error('Could not add user points')),
};
