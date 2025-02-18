// The real events the queue contain the eventSourceARN since it is configured in the infrastructure
import { SQSEvent, SQSRecord } from 'aws-lambda';
import { EventBridgeEvent } from 'aws-lambda/trigger/eventbridge';
import { DynamoDBStreams } from 'aws-sdk';

type DynamoDBStreamEvent = EventBridgeEvent<string, DynamoDBStreams.Record & { eventSourceARN: string }>;

function buildDynamoDBStreamTestEvent(
    userID: string,
    eventSourceARNDate: string,
    deviceID: string,
    event: string,
): DynamoDBStreamEvent {
    return {
        version: '0',
        id: '47ea6075-b891-a377-391d-4a1c6a79d091',
        'detail-type': 'Event from aws:dynamodb',
        source: 'Pipe betaT22FinikMapsDev-7X5tfVLacrrX',
        account: '996818757183',
        time: '2025-01-29T14:56:35Z',
        region: 'us-west-2',
        resources: [],
        detail: {
            eventID: 'c9c2f4a5ce23eee98d2ce9dc34242d29',
            eventName: 'INSERT',
            eventVersion: '1.1',
            eventSource: 'aws:dynamodb',
            awsRegion: 'us-west-2',
            dynamodb: {
                // In the event from the queue this was a number
                // ApproximateCreationDateTime: 1738162595,
                // But in current types this is a Date, so omitting this for now, not used anyways
                Keys: {
                    userID: {
                        S: userID,
                    },
                    deviceID: {
                        S: deviceID,
                    },
                },
                NewImage: {
                    date: {
                        N: '1738162595015',
                    },
                    event: {
                        S: event,
                    },
                    deviceID: {
                        S: deviceID,
                    },
                    userID: {
                        S: userID,
                    },
                },
                SequenceNumber: '23327600000000010030733946',
                SizeBytes: 196,
                StreamViewType: 'NEW_IMAGE',
            },
            eventSourceARN:
                'arn:aws:dynamodb:us-west-2:996818757183:table/betaT22FinikMapsDeviceEvents/stream/' +
                eventSourceARNDate,
        },
    };
}

function buildSQSRecord(
    {
        messageId,
        deviceID,
        userID,
        date,
    }: {
        messageId: string;
        deviceID: string;
        userID: string;
        date: string;
    },
    event: string,
): SQSRecord {
    return {
        messageId: messageId,
        receiptHandle: 'xyz-789',
        body: JSON.stringify(buildDynamoDBStreamTestEvent(userID, date, deviceID, event)),
        attributes: {} as any,
        messageAttributes: {},
        md5OfBody: '',
        eventSource: 'aws:sqs',
        eventSourceARN: 'arn:aws:sqs:us-west-2:123456789012:queue',
        awsRegion: 'us-west-2',
    };
}

export const approveDevice: SQSEvent = {
    Records: [
        buildSQSRecord(
            {
                messageId: 'record-with-approve-device-event',
                deviceID: 'device-id-from-approve-device-event',
                userID: 'APPROVE#user-id-from-approve-device-event',
                date: '2025-01-29T13:43:24.556',
            },
            'APPROVE',
        ),
    ],
};

export const twoApproveDevices: SQSEvent = {
    Records: [
        ...approveDevice.Records,
        buildSQSRecord(
            {
                messageId: 'record-with-second-approve-device-event',
                deviceID: 'device-id-from-second-approve-device-event',
                userID: 'APPROVE#user-id-from-second-approve-device-event',
                date: '2025-01-29T14:44:25.556',
            },
            'APPROVE',
        ),
    ],
};

export const approveAndDeleteDevice: SQSEvent = {
    Records: [
        ...approveDevice.Records,
        buildSQSRecord(
            {
                messageId: 'record-with-from-delete-device-event',
                deviceID: 'device-id-from-delete-device-event',
                userID: 'DELETE#user-id-from-delete-device-event',
                date: '2025-01-29T14:44:25.556',
            },
            'DELETE',
        ),
    ],
};

export const createDevice: SQSEvent = {
    Records: [
        buildSQSRecord(
            {
                messageId: 'record-with-from-create-device-event',
                deviceID: 'device-id-from-create-device-event',
                userID: 'CREATE#user-id-from-create-device-event',
                date: '2025-01-29T14:44:25.556',
            },
            'CREATE',
        ),
    ],
};

export const noDetails: SQSEvent = {
    Records: [
        {
            messageId: 'record-with-body-without-detail',
            receiptHandle: 'xyz-789',
            body: JSON.stringify({
                version: '0',
                id: '47ea6075-b891-a377-391d-4a1c6a79d091',
                'detail-type': 'Event from aws:dynamodb',
                source: 'Pipe betaT22FinikMapsDev-7X5tfVLacrrX',
                account: '996818757183',
                time: '2025-01-29T14:56:35Z',
                region: 'us-west-2',
                resources: [],
                // This is the important part
                detail: {},
            } as any),
            attributes: {} as any,
            messageAttributes: {},
            md5OfBody: '',
            eventSource: 'aws:sqs',
            eventSourceARN: 'arn:aws:sqs:us-west-2:123456789012:queue',
            awsRegion: 'us-west-2',
        },
    ],
};
