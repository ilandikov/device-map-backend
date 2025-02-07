import { SQSBatchResponse, SQSEvent } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { UsersClient, usersClient } from '../users/users-client';

export const handler = chainHandlers(defaultHandler, buildPointsHandler(usersClient));

type SQSHandler = (event: SQSEvent) => Promise<SQSBatchResponse>;

export function buildPointsHandler(users: UsersClient): SQSHandler {
    return async function (event: SQSEvent) {
        const batchItemFailures: SQSBatchItemFailure[] = [];
        for (const record of event.Records) {
            try {
                const message = JSON.parse(record.body);
                const dynamoRecord = message.detail.dynamodb;
                const newImage = dynamoRecord.NewImage;

                if (newImage.event.S === 'APPROVE') {
                    await users.points.addPointsForDeviceApproval(newImage.deviceID.S, newImage.userID.S, 10);
                }
            } catch (error) {
                batchItemFailures.push({ itemIdentifier: record.messageId });
            }
        }

        return { batchItemFailures };
    };
}
