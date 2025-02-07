import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { PointsClient, pointsClient } from '../points/points-client';

validateEnvironmentVariables(['USERS_TABLE_NAME']);

const { USERS_TABLE_NAME } = process.env;

export interface UsersClient {
    getUser: (id: string) => Promise<T22GetUserResponse>;
    points: PointsClient;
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
    points: pointsClient,
};
