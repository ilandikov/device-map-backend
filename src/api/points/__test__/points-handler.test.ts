import { SQSEvent } from 'aws-lambda';
import { buildPointsHandler } from '../points-handler';
import { rejectingUsersClient, resolvingUsersClient } from '../../users/__mocks__/users-client';

const approveEvent = {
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
            ApproximateCreationDateTime: 1738162595,
            Keys: {
                userID: {
                    S: 'user-id-from-approve-device-event',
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
                    S: 'user-id-from-approve-device-event',
                },
            },
            SequenceNumber: '23327600000000010030733946',
            SizeBytes: 196,
            StreamViewType: 'NEW_IMAGE',
        },
        eventSourceARN:
            'arn:aws:dynamodb:us-west-2:996818757183:table/betaT22FinikMapsDeviceEvents/stream/2025-01-29T13:43:24.556',
    },
};

function buildSQSTestRecord(
    messageId: string,
    dynamoDBStreamEvent: {
        version: string;
        id: string;
        'detail-type': string;
        source: string;
        account: string;
        time: string;
        region: string;
        resources: any[];
        detail: {
            eventID: string;
            eventName: string;
            eventVersion: string;
            eventSource: string;
            awsRegion: string;
            dynamodb: {
                ApproximateCreationDateTime: number;
                Keys: { userID: { S: string }; deviceID: { S: string } };
                NewImage: { date: { N: string }; event: { S: string }; deviceID: { S: string }; userID: { S: string } };
                SequenceNumber: string;
                SizeBytes: number;
                StreamViewType: string;
            };
            eventSourceARN: string;
        };
    },
) {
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

const secondApproveEvent = {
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
            ApproximateCreationDateTime: 1738162595,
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
        {
            messageId: 'record-with-first-approve-device-event',
            receiptHandle: 'xyz-789',
            body: JSON.stringify(approveEvent),
            attributes: {} as any,
            messageAttributes: {},
            md5OfBody: '',
            eventSource: 'aws:sqs',
            eventSourceARN: 'arn:aws:sqs:us-west-2:123456789012:queue',
            awsRegion: 'us-west-2',
        },
        {
            messageId: 'record-with-second-approve-device-event',
            receiptHandle: 'xyz-789',
            body: JSON.stringify(secondApproveEvent),
            attributes: {} as any,
            messageAttributes: {},
            md5OfBody: '',
            eventSource: 'aws:sqs',
            eventSourceARN: 'arn:aws:sqs:us-west-2:123456789012:queue',
            awsRegion: 'us-west-2',
        },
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
