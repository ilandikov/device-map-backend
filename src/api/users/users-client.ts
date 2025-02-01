import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';

validateEnvironmentVariables(['USERS_TABLE_NAME']);

const { USERS_TABLE_NAME } = process.env;

export interface UsersClient {
    getUser: (id: string) => Promise<T22GetUserResponse>;
    addPoints: (id: string, points: number) => Promise<void>;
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
    addPoints: (id, award) =>
        new DocumentClient()
            .update({
                TableName: `${USERS_TABLE_NAME}`,
                Key: { id },
                UpdateExpression: 'ADD points :award',
                ExpressionAttributeValues: { ':award': award },
            })
            .promise()
            .then(),
};
