import { buildPointsHandler } from '../points-handler';
import { rejectingPointsClient, resolvingPointsClient } from '../../clients/__mocks__/points-client';
import { rejectingFetcher, resolvingFetcher } from '../../clients/__mocks__/fetcher';
import { approveDevice, createDevice, deleteDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

function testFetchSentQuery(call: number, input: any, query: string) {
    expect(resolvingFetcher).toHaveBeenNthCalledWith(
        call,
        'https://pbnielyuqffgfdujfk3233kyjq.appsync-api.us-west-2.amazonaws.com/graphql',
        {
            method: 'POST',
            hostname: 'localhost',
            query: {},
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'da2-wp6rpppku5djvbs42rdd6rww6a',
                host: 'pbnielyuqffgfdujfk3233kyjq.appsync-api.us-west-2.amazonaws.com',
            },
            body: JSON.stringify({
                query: query,
                variables: { input },
            }),
            protocol: 'https:',
            path: '/graphql',
        },
    );
}

const mockTimestamp = 1577836800000;

beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date(mockTimestamp));
});

afterAll(() => {
    jest.useRealTimers();
});

describe('points handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle event without records', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetcher,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingPointsClient, resolvingFetcher)(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(2);
        testFetchSentQuery(
            1,
            {
                id: 'user-id-from-approve-device-event',
                award: 10,
            },
            `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
        );
        testFetchSentQuery(
            2,
            {
                id: 'device-id-from-approve-device-event',
            },
            `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
        );
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(rejectingPointsClient, rejectingFetcher)(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(0);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingPointsClient, resolvingFetcher)(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(0);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetcher,
        )(twoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(4);
        testFetchSentQuery(
            1,
            {
                id: 'user-id-from-approve-device-event',
                award: 10,
            },
            `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
        );
        testFetchSentQuery(
            2,
            {
                id: 'device-id-from-approve-device-event',
            },
            `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
        );
        testFetchSentQuery(
            3,
            {
                id: 'user-id-from-second-approve-device-event',
                award: 10,
            },
            `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
        );
        testFetchSentQuery(
            4,
            {
                id: 'device-id-from-second-approve-device-event',
            },
            `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
        );
    });

    it('should handle approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingPointsClient, resolvingFetcher)(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(2);
        testFetchSentQuery(
            1,
            {
                id: 'user-id-from-approve-device-event',
                award: 10,
            },
            `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
        );
        testFetchSentQuery(
            2,
            {
                id: 'device-id-from-approve-device-event',
            },
            `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
        );
    });

    it('should handle delete device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingPointsClient, resolvingFetcher)(deleteDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(1);
        testFetchSentQuery(
            1,
            {
                id: 'device-id-from-delete-device-event',
            },
            `
mutation T22DeleteDevice($input: T22DeleteDeviceInput!) {
    T22DeleteDevice(input: $input) {        
        id
    }
}`,
        );
    });

    it('should handle create device event and send device created mutation', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingPointsClient, resolvingFetcher)(createDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(1);
        testFetchSentQuery(
            1,
            {
                id: 'device-id-from-create-device-event',
                creatorID: 'user-id-from-create-device-event',
                location: { lon: 8.860304, lat: 12.65432 },
            },
            `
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
}`,
        );
    });

    it('should report event as failed if the mutation was not triggered well', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingPointsClient, rejectingFetcher)(createDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: '7725b0bb-d86a-43c0-8585-5af300a83827' }]);
    });
});
