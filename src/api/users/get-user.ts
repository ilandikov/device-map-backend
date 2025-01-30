import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';

export async function getUser(): Promise<T22GetUserResponse> {
    const usersClient = {
        getUser: () => Promise.resolve({} as any),
    };
    return await usersClient.getUser();
}
