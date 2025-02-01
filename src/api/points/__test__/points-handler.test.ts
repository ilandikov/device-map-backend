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
                    S: '6c79b870-dda5-4fbf-95c8-51b900a39f28',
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
                    S: '6c79b870-dda5-4fbf-95c8-51b900a39f28',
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

const eventWithApproveDevice: SQSEvent = {
    Records: [
        {
            messageId: 'record-with-approve-device-event',
            receiptHandle: 'xyz-789',
            body: JSON.stringify(approveEvent),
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
    it('should handle event without records', async () => {
        const eventWithoutRecords = {
            Records: [],
        };

        const pointsHandler = buildPointsHandler(resolvingUsersClient);

        expect(await pointsHandler(eventWithoutRecords)).toEqual({ batchItemFailures: [] });
    });

    it('should handle one approve device event', async () => {
        const pointsHandler = buildPointsHandler(resolvingUsersClient);

        expect(await pointsHandler(eventWithApproveDevice)).toEqual({ batchItemFailures: [] });

        expect(resolvingUsersClient.addPoints).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.addPoints).toHaveBeenCalledWith('6c79b870-dda5-4fbf-95c8-51b900a39f28', 10);
    });

    it('should report failed approve device event', async () => {
        const pointsHandler = buildPointsHandler(rejectingUsersClient);

        expect(await pointsHandler(eventWithApproveDevice)).toEqual({
            batchItemFailures: [{ itemIdentifier: 'record-with-approve-device-event' }],
        });
    });

    it('should report unknown event', async () => {
        const pointsHandler = buildPointsHandler(resolvingUsersClient);

        expect(await pointsHandler(SQSEventWithoutDetail)).toEqual({
            batchItemFailures: [{ itemIdentifier: 'record-with-body-without-detail' }],
        });
    });
});
