import { SQSBatchResponse, SQSEvent } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { DynamoDB } from 'aws-sdk';
import { T22Device } from '@mancho-school-t22/graphql-types';
import { HttpRequest } from '@smithy/protocol-http';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { DevicesClient, devicesClient } from '../clients/devices-client';
import { buildDevice } from '../devices/create-device';
import { PointsClient, pointsClient } from '../clients/points-client';
import { DeviceEvent } from '../clients/device-event';

export const handler = chainHandlers(defaultHandler, buildPointsHandler(pointsClient, devicesClient, fetch));

type SQSHandler = (event: SQSEvent) => Promise<SQSBatchResponse>;

export type Fetch = (input: string, httpRequest: HttpRequest) => Promise<Response>;

export function buildPointsHandler(points: PointsClient, devices: DevicesClient, fetch: Fetch): SQSHandler {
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
                    case DeviceEvent.APPROVE:
                        await points.forDeviceApproval(deviceID, userID, 10);
                        await devices.approve(deviceID);
                        break;
                    case DeviceEvent.CREATE: {
                        const newDevice = buildDevice(deviceID, userID, deviceEvent.location);
                        await devices.create(newDevice);
                        // TODO remove this log
                        console.log(`Created device with id ${newDevice.id} at location ${newDevice.location}`);
                        setTimeout(async () => {
                            await sendT22DeviceCreatedMutation(newDevice, fetch);
                        }, 1000);

                        break;
                    }
                    case DeviceEvent.DELETE:
                        await devices.delete(deviceID);
                        break;
                }
            } catch (error) {
                batchItemFailures.push({ itemIdentifier: record.messageId });
            }
        }

        return { batchItemFailures };
    };
}

async function sendT22DeviceCreatedMutation(newDevice: T22Device, fetch: Fetch) {
    // TODO the endpoint address has to go to the env
    const appSyncEndpoint = 'https://pbnielyuqffgfdujfk3233kyjq.appsync-api.us-west-2.amazonaws.com/graphql';
    const url = new URL(appSyncEndpoint);

    const httpRequest = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.X_API_KEY!,
            host: url.host,
        },
        body: JSON.stringify({
            query: `
mutation T22DeviceCreated($input: T22DeviceCreatedInput!) {
    T22DeviceCreated(input: $input) {        
        id
        location {
            lat
            lon
        }
        createdDate
        creatorID
        approvals
        lastUpdate
    }
}`,
            variables: { input: { device: newDevice } },
        }),
    });

    try {
        console.log('Sending device created mutation:');
        const response = await fetch(appSyncEndpoint, httpRequest);
        const data = await response.json();
        console.log('Device created mutation was executed successfully:');
        console.log(JSON.stringify(data));
    } catch (error) {
        console.log('Error sending device created mutation:');
        console.log(error);
    }
}
