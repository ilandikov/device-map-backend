import { buildPointsHandler } from '../points-handler';
import { rejectingPointsClient, resolvingPointsClient } from '../../clients/__mocks__/points-client';
import { rejectingFetch, resolvingFetch } from '../../clients/__mocks__/fetch';
import { approveDevice, createDevice, deleteDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

function testFetchSentQuery(call: number, input: any, query: string) {
    expect(resolvingFetch).toHaveBeenNthCalledWith(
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
            resolvingFetch,
            resolvingFetch,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetch,
            resolvingFetch,
        )(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledWith('user-id-from-approve-device-event', 10);

        expect(resolvingFetch).toHaveBeenCalledTimes(1);
        testFetchSentQuery(
            1,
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
        const { batchItemFailures } = await buildPointsHandler(
            rejectingPointsClient,
            resolvingFetch,
            resolvingFetch,
        )(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);

        expect(resolvingFetch).toHaveBeenCalledTimes(0);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetch,
            resolvingFetch,
        )(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);

        expect(resolvingFetch).toHaveBeenCalledTimes(0);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetch,
            resolvingFetch,
        )(twoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(2);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'user-id-from-approve-device-event',
            10,
        );
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(
            2,
            'user-id-from-second-approve-device-event',
            10,
        );

        expect(resolvingFetch).toHaveBeenCalledTimes(2);
        testFetchSentQuery(
            1,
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
            2,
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
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetch,
            resolvingFetch,
        )(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'user-id-from-approve-device-event',
            10,
        );

        expect(resolvingFetch).toHaveBeenCalledTimes(1);
        testFetchSentQuery(
            1,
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
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetch,
            resolvingFetch,
        )(deleteDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetch).toHaveBeenCalledTimes(1);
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
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingFetch,
            resolvingFetch,
        )(createDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetch).toHaveBeenCalledTimes(1);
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

    it('should not report event as failed if the mutation was not triggered well', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            rejectingFetch,
            rejectingFetch,
        )(createDevice);

        expect(batchItemFailures).toEqual([]);
    });
});
