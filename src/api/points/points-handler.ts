import { SQSBatchResponse, SQSEvent } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { DynamoDB } from 'aws-sdk';
import { T22DeviceCreatedInput, T22DeviceCreatedInput2 } from '@mancho-school-t22/graphql-types';
import { HttpRequest } from '@smithy/protocol-http';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { DevicesClient, devicesClient } from '../clients/devices-client';
import { PointsClient, pointsClient } from '../clients/points-client';
import { DeviceEvent } from '../clients/device-event';
import { buildDevice } from '../devices/device-created';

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
                        // TODO this build device has to be removed after the new mutation is used
                        const newDevice = buildDevice(deviceID, userID, deviceEvent.location);
                        await sendT22DeviceCreatedMutation({ device: newDevice }, fetch);
                        await sendT22DeviceCreatedMutation2(
                            { id: deviceID, creatorID: userID, location: deviceEvent.location },
                            fetch,
                        );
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

async function sendT22DeviceCreatedMutation(input: T22DeviceCreatedInput, fetch: Fetch) {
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
            variables: { input },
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

async function sendT22DeviceCreatedMutation2(input: T22DeviceCreatedInput2, fetch: Fetch) {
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
mutation T22DeviceCreated2($input: T22DeviceCreatedInput2!) {
    T22DeviceCreated2(input: $input) {        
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
            variables: { input },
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
