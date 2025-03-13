import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';

validateEnvironmentVariables(['USERS_TABLE_NAME']);

const { USERS_TABLE_NAME } = process.env;

export interface PointsClient {
    forDeviceApproval: (deviceID: string, userID: string, points: number) => Promise<void>;
}

export const pointsClient: PointsClient = {
    forDeviceApproval: (_deviceID, userID, points) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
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
