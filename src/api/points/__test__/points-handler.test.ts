import { SQSEvent, SQSRecord } from 'aws-lambda';
import { DynamoDBStreams } from 'aws-sdk';
import { EventBridgeEvent } from 'aws-lambda/trigger/eventbridge';
import { buildPointsHandler } from '../points-handler';
import { rejectingUsersClient, resolvingUsersClient } from '../../users/__mocks__/users-client';

// The real events the queue contain the eventSourceARN since it is configured in the infrastructure
type DynamoDBStreamEvent = EventBridgeEvent<string, DynamoDBStreams.Record & { eventSourceARN: string }>;

function buildDynamoDBStreamTestEvent(userId: string, eventSourceARNDate: string): DynamoDBStreamEvent {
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
                // TODO
                // In the event from the queue this was a number
                // ApproximateCreationDateTime: 1738162595,
                // But in current types this is a Date, so omitting this for now, not used anyways
                Keys: {
                    userID: {
                        S: userId,
                    },
                    deviceID: {
                        S: '8da602b4-56ce-494a-a1f5-9ee81c9ac30e',
                    },
                },
                NewImage: {
                    date: {
                        N: '1738162595015',
                    },
                    event: {
                        S: 'APPROVE',
                    },
                    deviceID: {
                        S: '8da602b4-56ce-494a-a1f5-9ee81c9ac30e',
                    },
                    userID: {
                        S: userId,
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

const approveEvent: DynamoDBStreamEvent = buildDynamoDBStreamTestEvent(
    'user-id-from-approve-device-event',
    '2025-01-29T13:43:24.556',
);

function buildSQSTestRecord(messageId: string, dynamoDBStreamEvent: DynamoDBStreamEvent): SQSRecord {
    return {
        messageId: messageId,
        receiptHandle: 'xyz-789',
        body: JSON.stringify(dynamoDBStreamEvent),
        attributes: {} as any,
        messageAttributes: {},
        md5OfBody: '',
        eventSource: 'aws:sqs',
        eventSourceARN: 'arn:aws:sqs:us-west-2:123456789012:queue',
        awsRegion: 'us-west-2',
    };
}

const eventWithApproveDevice: SQSEvent = {
    Records: [buildSQSTestRecord('record-with-approve-device-event', approveEvent)],
};

const secondApproveEvent: DynamoDBStreamEvent = {
    version: '0',
    id: 'second-approve-event-id',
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
            // TODO
            // In the event from the queue this was a number
            // ApproximateCreationDateTime: 1738162595,
            // But in current types this is a Date, so omitting this for now, not used anyways
            Keys: {
                userID: {
                    S: 'user-id-from-second-approve-device-event',
                },
                deviceID: {
                    S: '8da602b4-56ce-494a-a1f5-9ee81c9ac30e',
                },
            },
            NewImage: {
                date: {
                    N: '1738162595015',
                },
                event: {
                    S: 'APPROVE',
                },
                deviceID: {
                    S: '8da602b4-56ce-494a-a1f5-9ee81c9ac30e',
                },
                userID: {
                    S: 'user-id-from-second-approve-device-event',
                },
            },
            SequenceNumber: '23327600000000010030733946',
            SizeBytes: 196,
            StreamViewType: 'NEW_IMAGE',
        },
        eventSourceARN:
            'arn:aws:dynamodb:us-west-2:996818757183:table/betaT22FinikMapsDeviceEvents/stream/2025-01-29T14:44:25.556',
    },
};

const eventWithTwoApproveDevices: SQSEvent = {
    Records: [
        buildSQSTestRecord('record-with-first-approve-device-event', approveEvent),
        buildSQSTestRecord('record-with-second-approve-device-event', secondApproveEvent),
    ],
};

const eventWithoutDetail = {
    version: '0',
    id: '47ea6075-b891-a377-391d-4a1c6a79d091',
    'detail-type': 'Event from aws:dynamodb',
    source: 'Pipe betaT22FinikMapsDev-7X5tfVLacrrX',
    account: '996818757183',
    time: '2025-01-29T14:56:35Z',
    region: 'us-west-2',
    resources: [],
    detail: {},
};

const SQSEventWithoutDetail: SQSEvent = {
    Records: [
        {
            messageId: 'record-with-body-without-detail',
            receiptHandle: 'xyz-789',
            body: JSON.stringify(eventWithoutDetail),
            attributes: {} as any,
            messageAttributes: {},
            md5OfBody: '',
            eventSource: 'aws:sqs',
            eventSourceARN: 'arn:aws:sqs:us-west-2:123456789012:queue',
            awsRegion: 'us-west-2',
        },
    ],
};

describe('points handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle event without records', async () => {
        const eventWithoutRecords = {
            Records: [],
        };

        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(eventWithoutRecords);

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(eventWithApproveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.addPoints).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.addPoints).toHaveBeenCalledWith('user-id-from-approve-device-event', 10);
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(rejectingUsersClient)(eventWithApproveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(SQSEventWithoutDetail);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(eventWithTwoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.addPoints).toHaveBeenCalledTimes(2);
        expect(resolvingUsersClient.addPoints).toHaveBeenNthCalledWith(1, 'user-id-from-approve-device-event', 10);
        expect(resolvingUsersClient.addPoints).toHaveBeenNthCalledWith(
            2,
            'user-id-from-second-approve-device-event',
            10,
        );
    });
});
