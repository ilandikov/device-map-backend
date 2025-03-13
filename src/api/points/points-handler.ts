import { SQSBatchResponse, SQSEvent } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { DynamoDB } from 'aws-sdk';
import { HttpRequest } from '@smithy/protocol-http';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { PointsClient, pointsClient } from '../clients/points-client';
import { DeviceEvent } from '../clients/device-event';

export const handler = chainHandlers(defaultHandler, buildPointsHandler(pointsClient, fetch));

type SQSHandler = (event: SQSEvent) => Promise<SQSBatchResponse>;

export type Fetch = (input: string, httpRequest: HttpRequest) => Promise<Response>;

type DataFetcher = (endpoint: string, httpRequest: HttpRequest) => Promise<any>;

export function buildPointsHandler(points: PointsClient, fetch: Fetch): SQSHandler {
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
                        await points.forDeviceApproval(userID, 10);
                        await sendInternalMutation(
                            approveDeviceMutation,
                            {
                                id: deviceID,
                            },
                            fetch,
                            async (endpoint: string, httpRequest: HttpRequest) => {
                                const response = await fetch(endpoint, httpRequest);
                                return await response.json();
                            },
                        );
                        break;
                    case DeviceEvent.CREATE: {
                        await sendInternalMutation(
                            createDeviceMutation,
                            {
                                id: deviceID,
                                creatorID: userID,
                                location: deviceEvent.location,
                            },
                            fetch,
                            async (endpoint: string, httpRequest: HttpRequest) => {
                                const response = await fetch(endpoint, httpRequest);
                                return await response.json();
                            },
                        );
                        break;
                    }
                    case DeviceEvent.DELETE:
                        await sendInternalMutation(
                            deleteDeviceMutation,
                            {
                                id: deviceID,
                            },
                            fetch,
                            async (endpoint: string, httpRequest: HttpRequest) => {
                                const response = await fetch(endpoint, httpRequest);
                                return await response.json();
                            },
                        );
                        break;
                }
            } catch (error) {
                batchItemFailures.push({ itemIdentifier: record.messageId });
            }
        }

        return { batchItemFailures };
    };
}

async function sendInternalMutation<TInput>(query: string, input: TInput, _fetch: Fetch, dataFetcher: DataFetcher) {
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
            query,
            variables: { input },
        }),
    });

    try {
        console.log('Sending device created mutation:');
        const data = await dataFetcher(appSyncEndpoint, httpRequest);
        console.log('Device created mutation was executed successfully:');
        console.log(JSON.stringify(data));
    } catch (error) {
        console.log('Error sending device created mutation:');
        console.log(error);
    }
}

const createDeviceMutation = `
mutation T22CreateDevice($input: T22CreateDeviceInput!) {
    T22CreateDevice(input: $input) {        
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
}`;

const approveDeviceMutation = `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`;

const deleteDeviceMutation = `
mutation T22DeleteDevice($input: T22DeleteDeviceInput!) {
    T22DeleteDevice(input: $input) {        
        id
    }
}`;
