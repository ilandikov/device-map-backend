import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { UsersClient } from './users-client';

export async function getUser(usersClient: UsersClient): Promise<T22GetUserResponse> {
    return await usersClient.getUser('');
}
