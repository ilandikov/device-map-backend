import { UsersClient } from '../users-client';

export const resolvingUsersClient: UsersClient = {
    getUser: () =>
        Promise.resolve({
            id: 'this is a test user id with 100500 points',
            points: 100500,
        }),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user')),
};
