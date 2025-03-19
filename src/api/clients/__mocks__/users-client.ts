import { UsersClient } from '../users-client';

export const resolvingUsersClient: jest.Mocked<UsersClient> = {
    getUser: jest.fn((id) => Promise.resolve({ id, points: 100500 })),
    awardsPoints: jest.fn((id, points) => Promise.resolve({ id, points: 1000 + points })),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user from DB')),
    awardsPoints: () => Promise.reject(new Error('Could not add user points')),
};
