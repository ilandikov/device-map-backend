import { SQSBatchResponse, SQSEvent, SQSRecord } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { DynamoDB } from 'aws-sdk';
import { HttpRequest } from '@smithy/protocol-http';
import {
    T22ApproveDeviceInput,
    T22AwardPointsInput,
    T22CreateDeviceInput,
    T22DeleteDeviceInput,
} from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { DeviceEvent } from '../clients/device-event';

const dataFetcherWithFetch = async (endpoint: string, httpRequest: HttpRequest) => {
    const response = await fetch(endpoint, httpRequest);
    return await response.json();
};

export const handler = chainHandlers(
    defaultHandler,
    buildSQSConsumer(dataFetcherWithFetch, processRecordWithDeviceEvent),
);

type SQSConsumer = (event: SQSEvent) => Promise<SQSBatchResponse>;

export type DataFetcher = (endpoint: string, httpRequest: HttpRequest) => Promise<any>;

// TODO there is room for improvement here - this is a generic SQS record handler, need to extract something from here that is easily testable
export function buildSQSConsumer(
    dataFetcher: DataFetcher,
    berrySauce: (
        record: SQSRecord,
        batchItemFailures: SQSBatchItemFailure[],
        dataFetcher: DataFetcher,
    ) => Promise<void>,
): SQSConsumer {
    return async function (event: SQSEvent) {
        const batchItemFailures: SQSBatchItemFailure[] = [];

        const appleSauce = (record: SQSRecord, batchItemFailures: SQSBatchItemFailure[], dataFetcher: DataFetcher) =>
            berrySauce(record, batchItemFailures, dataFetcher);

        const recordProcessingResults = event.Records.map(
            async (record) => await appleSauce(record, batchItemFailures, dataFetcher),
        );
        await Promise.allSettled(recordProcessingResults);

        return { batchItemFailures };
    };
}

export async function processRecordWithDeviceEvent(
    record: SQSRecord,
    batchItemFailures: SQSBatchItemFailure[],
    dataFetcher: DataFetcher,
) {
    try {
        const message = JSON.parse(record.body);
        const newImage = message.detail.dynamodb.NewImage;
        const deviceEvent = DynamoDB.Converter.unmarshall(newImage);

        const deviceID = deviceEvent.deviceID;
        const userID = deviceEvent.userID.split('#')[1];

        switch (deviceEvent.event) {
            case DeviceEvent.APPROVE:
                await sendInternalMutation<T22AwardPointsInput>(
                    awardPointsMutation,
                    {
                        id: userID,
                        award: 10,
                    },
                    dataFetcher,
                );
                await sendInternalMutation<T22ApproveDeviceInput>(
                    approveDeviceMutation,
                    {
                        id: deviceID,
                    },
                    dataFetcher,
                );
                break;
            case DeviceEvent.CREATE: {
                await sendInternalMutation<T22CreateDeviceInput>(
                    createDeviceMutation,
                    {
                        id: deviceID,
                        creatorID: userID,
                        location: deviceEvent.location,
                    },
                    dataFetcher,
                );
                break;
            }
            case DeviceEvent.DELETE:
                await sendInternalMutation<T22DeleteDeviceInput>(
                    deleteDeviceMutation,
                    {
                        id: deviceID,
                    },
                    dataFetcher,
                );
                break;
        }
    } catch (error) {
        batchItemFailures.push({ itemIdentifier: record.messageId });
    }
}

async function sendInternalMutation<TInput>(query: string, input: TInput, dataFetcher: DataFetcher) {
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
        throw error;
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

const awardPointsMutation = `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`;
