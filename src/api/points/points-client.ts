import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';

validateEnvironmentVariables(['USERS_TABLE_NAME', 'DEVICE_EVENTS_TABLE_NAME']);

const { USERS_TABLE_NAME, DEVICE_EVENTS_TABLE_NAME } = process.env;

export interface PointsClient {
    addPointsForDeviceApproval: (deviceID: string, userID: string, points: number) => Promise<void>;
}

export const pointsClient: PointsClient = {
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
};
