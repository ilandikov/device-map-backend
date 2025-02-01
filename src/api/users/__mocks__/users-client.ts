import { UsersClient } from '../users-client';

export const resolvingUsersClient: UsersClient = {
    getUser: (id) => Promise.resolve({ id, points: 100500 }),
    addPoints: jest.fn(),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user')),
    addPoints: () => Promise.reject(new Error('Could not add user points')),
};
