import { UsersClient } from '../users-client';

export const resolvingUsersClient: jest.Mocked<UsersClient> = {
    getUser: jest.fn((id) => Promise.resolve({ id, points: 100500 })),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user from DB')),
};
