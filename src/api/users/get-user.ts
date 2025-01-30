import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';

interface UsersClient {
    getUser: () => Promise<T22GetUserResponse>;
}

export async function getUser(): Promise<T22GetUserResponse> {
    const usersClient: UsersClient = {
        getUser: () => Promise.resolve({} as any),
    };
    return await usersClient.getUser();
}
