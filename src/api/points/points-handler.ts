import { SQSBatchResponse, SQSEvent } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { DynamoDB } from 'aws-sdk';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { PointsClient, pointsClient } from './points-client';

export const handler = chainHandlers(defaultHandler, buildPointsHandler(pointsClient));

type SQSHandler = (event: SQSEvent) => Promise<SQSBatchResponse>;

export function buildPointsHandler(points: PointsClient): SQSHandler {
    return async function (event: SQSEvent) {
        const batchItemFailures: SQSBatchItemFailure[] = [];
        for (const record of event.Records) {
            try {
                const message = JSON.parse(record.body);
                const newImage = message.detail.dynamodb.NewImage;
                const deviceID = newImage.deviceID.S;
                const userID = (newImage.userID.S as string).split('#')[1];

                const deviceEvent = DynamoDB.Converter.unmarshall(newImage);

                switch (deviceEvent.event) {
                    case 'APPROVE':
                        await points.forDeviceApproval(deviceID, userID, 10);
                        break;
                }
            } catch (error) {
                batchItemFailures.push({ itemIdentifier: record.messageId });
            }
        }

        return { batchItemFailures };
    };
}
