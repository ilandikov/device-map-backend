import { UsersClient } from '../users-client';

export const resolvingUsersClient: jest.Mocked<UsersClient> = {
    getUser: jest.fn((id) => Promise.resolve({ id, points: 100500 })),
};

export const rejectingUsersClient: jest.Mocked<UsersClient> = {
    getUser: jest.fn((_) => Promise.reject(new Error('Could not get user from DB'))),
};
