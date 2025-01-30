import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { getUserID } from '../common/appsync-event-types';
import { UsersClient } from './users-client';

export async function getUser(usersClient: UsersClient, identity: AppSyncIdentity): Promise<T22GetUserResponse> {
    return await usersClient.getUser(getUserID(identity));
}
