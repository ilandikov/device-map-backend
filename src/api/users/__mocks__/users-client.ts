import { UsersClient } from '../users-client';

export const resolvingUsersClient: UsersClient = {
    getUser: () => Promise.resolve({} as any),
};
