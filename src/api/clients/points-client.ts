import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { T22User } from '@mancho-school-t22/graphql-types';

validateEnvironmentVariables(['USERS_TABLE_NAME']);

const { USERS_TABLE_NAME } = process.env;

export interface PointsClient {
    forDeviceApproval: (userID: string, points: number) => Promise<T22User>;
}

const usersTableName = `${USERS_TABLE_NAME}`;

export const pointsClient: PointsClient = {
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
