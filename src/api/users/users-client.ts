import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';

export interface UsersClient {
    getUser: () => Promise<T22GetUserResponse>;
}

export const usersClient: UsersClient = {
    getUser: () => Promise.resolve({} as any),
};
