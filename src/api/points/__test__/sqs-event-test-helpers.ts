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
        {
            messageId: '7725b0bb-d86a-43c0-8585-5af300a83827',
            receiptHandle:
                'AQEBTyqtPHsv1107QfjCCaFLVcq3VWCGLpvg0s3Ry7S5Z06qf2oSm69MjDus7ob6ol9MW3m7TJKlEexmsrDGKIWelhweGomc+p429Kohb/ZEzLUzdm5wx9rrpoXMXyYytEtixF6layumiTagh0QXcbZH2xSoubcVKyLzOuLHENznbBVGDVbCWgW31so3M6wygHFRc/OUypqv3fZSQR1TdDBGMsn0n6RBH+rXKxE6a+AyoBg73jNtZ35CCA58zbR8csRXxAqbgBf65GfBgEFh+0lhhmWdEyhp0GNyQ0iNCn7dlpNwbSptIhZCdeF0THGfA4nN9r5RQvZQolwp+WwYxJYnf9mtNXwp//HMjec2/QChT6dKSf3WdLD/Yt1Y1UMt3VFvySMiq+EUPF5ggroA1MGK5MxYDrqg9cx+u3qfTQpnSK4=',
            body: JSON.stringify({
                version: '0',
                id: 'cea6a340-4c9f-be2c-084c-2a3208778eeb',
                'detail-type': 'Event from aws:dynamodb',
                source: 'Pipe betaT22FinikMapsDev-7X5tfVLacrrX',
                account: '996818757183',
                time: '2025-02-18T17:29:18Z',
                region: 'us-west-2',
                resources: [],
                detail: {
                    eventID: '2ef21a3d6fd2ec6e38369f8802603d6b',
                    eventName: 'INSERT',
                    eventVersion: '1.1',
                    eventSource: 'aws:dynamodb',
                    awsRegion: 'us-west-2',
                    dynamodb: {
                        ApproximateCreationDateTime: 1739899758,
                        Keys: {
                            deviceID: { S: 'device-id-from-create-device-event' },
                            userID: { S: 'CREATE#user-id-from-create-device-event' },
                        },
                        NewImage: {
                            deviceID: { S: 'device-id-from-create-device-event' },
                            userID: { S: 'CREATE#user-id-from-create-device-event' },
                            date: { N: '1739899757580' },
                            event: { S: 'CREATE' },
                            location: { M: { lon: { N: '8.860304' }, lat: { N: '12.65432' } } },
                        },
                        SequenceNumber: '121829900000825877715156270',
                        SizeBytes: 238,
                        StreamViewType: 'NEW_IMAGE',
                    },
                    eventSourceARN:
                        'arn:aws:dynamodb:us-west-2:996818757183:table/betaT22FinikMapsDeviceEvents/stream/2025-01-29T13:43:24.556',
                },
            }),
            attributes: {} as any,
            messageAttributes: {},
            md5OfBody: '550c15211697899bc0181185517e6654',
            eventSource: 'aws:sqs',
            eventSourceARN: 'arn:aws:sqs:us-west-2:996818757183:betaT22DeviceEventsQueue',
            awsRegion: 'us-west-2',
        },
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
