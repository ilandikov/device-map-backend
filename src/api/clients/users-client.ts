import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { T22User } from '@mancho-school-t22/graphql-types';
import { usersTableName } from './points-client';

validateEnvironmentVariables(['USERS_TABLE_NAME']);

const { USERS_TABLE_NAME } = process.env;

export interface UsersClient {
    getUser: (id: string) => Promise<T22User>;
    forDeviceApproval: (userID: string, points: number) => Promise<T22User>;
}

export const usersClient: UsersClient = {
    getUser: (id: string) =>
        new DocumentClient()
            .get({ TableName: `${USERS_TABLE_NAME}`, Key: { id } })
            .promise()
            .then((output) => ({
                id,
                points: output.Item?.points ?? 0,
            })),
    forDeviceApproval: (userID, points) =>
        new DocumentClient()
            .update({
                TableName: usersTableName,
                Key: { id: userID },
                UpdateExpression: 'ADD points :points',
                ExpressionAttributeValues: { ':points': points },
                ReturnValues: 'ALL_NEW',
            })
            .promise()
            // TODO add type guards and check !result.Attributes
            .then((result) => {
                console.log('from pointsClient.forDeviceApproval():', result);
                return result.Attributes as T22User;
            }),
};
