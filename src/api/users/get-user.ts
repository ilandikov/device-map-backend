import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { UsersClient } from '../clients/users-client';
import { getUserID } from '../common/get-user-id';

export async function getUser(usersClient: UsersClient, identity: AppSyncIdentity): Promise<T22GetUserResponse> {
    const userID = getUserID(identity);
    return { user: await usersClient.getUser(userID) };
}
