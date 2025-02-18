import { SQSBatchResponse, SQSEvent } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { DynamoDB } from 'aws-sdk';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { DevicesClient, devicesClient } from '../clients/devices-client';
import { buildDevice } from '../devices/create-device';
import { PointsClient, pointsClient } from './points-client';

export const handler = chainHandlers(defaultHandler, buildPointsHandler(pointsClient, devicesClient));

type SQSHandler = (event: SQSEvent) => Promise<SQSBatchResponse>;

export function buildPointsHandler(points: PointsClient, _devices: DevicesClient): SQSHandler {
    return async function (event: SQSEvent) {
        const batchItemFailures: SQSBatchItemFailure[] = [];
        for (const record of event.Records) {
            try {
                const message = JSON.parse(record.body);
                const newImage = message.detail.dynamodb.NewImage;
                const deviceEvent = DynamoDB.Converter.unmarshall(newImage);

                const deviceID = deviceEvent.deviceID;
                const userID = deviceEvent.userID.split('#')[1];

                switch (deviceEvent.event) {
                    case 'APPROVE':
                        await points.forDeviceApproval(deviceID, userID, 10);
                        break;
                    case 'CREATE':
                        // TODO
                        // creation date may be removed from parameters, it is always Date.now()
                        await _devices.create(buildDevice(deviceID, Date.now(), userID, deviceEvent.location));
                        break;
                }
            } catch (error) {
                batchItemFailures.push({ itemIdentifier: record.messageId });
            }
        }

        return { batchItemFailures };
    };
}
