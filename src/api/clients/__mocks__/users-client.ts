import { UsersClient } from '../users-client';

export const resolvingUsersClient: UsersClient = {
    getUser: jest.fn().mockImplementation((id) => Promise.resolve({ id, points: 100500 })),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user from DB')),
};
