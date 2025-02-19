import { UsersClient } from '../../clients/users-client';

export const resolvingUsersClient: UsersClient = {
    getUser: (id) => Promise.resolve({ id, points: 100500 }),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user from DB')),
};
