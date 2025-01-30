import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { UsersClient } from './users-client';

export async function getUser(): Promise<T22GetUserResponse> {
    const usersClient: UsersClient = {
        getUser: () => Promise.resolve({} as any),
    };
    return await usersClient.getUser();
}
