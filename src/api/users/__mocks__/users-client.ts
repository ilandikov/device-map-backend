import { UsersClient } from '../users-client';

export const resolvingUsersClient: UsersClient = {
    getUser: () => Promise.resolve({} as any),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user')),
};
