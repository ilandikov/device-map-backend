import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';

validateEnvironmentVariables(['USERS_TABLE_NAME', 'DEVICE_EVENTS_TABLE_NAME']);

const { USERS_TABLE_NAME, DEVICE_EVENTS_TABLE_NAME } = process.env;

interface PointsClient {
    addPointsForDeviceApproval: (deviceID: string, userID: string, points: number) => Promise<void>;
}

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
    points: {
        addPointsForDeviceApproval: (deviceID, userID, points) =>
            new DocumentClient()
                .transactWrite({
                    TransactItems: [
                        {
                            Update: {
                                TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                                Key: { deviceID, userID },
                                // This restricts event processing more than one time
                                ConditionExpression: 'attribute_not_exists(processedDate)',
                                UpdateExpression: 'SET processedDate = :timestamp',
                                ExpressionAttributeValues: { ':timestamp': Date.now() },
                            },
                        },
                        {
                            Update: {
                                TableName: `${USERS_TABLE_NAME}`,
                                Key: { id: userID },
                                UpdateExpression: 'ADD points :points',
                                ExpressionAttributeValues: { ':points': points },
                            },
                        },
                    ],
                })
                .promise()
                .then(),
    },
};
