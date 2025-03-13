import { buildPointsHandler } from '../points-handler';
import { rejectingFetcher, resolvingFetcher } from '../../clients/__mocks__/fetcher';
import { approveDevice, createDevice, deleteDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

function testSentMutations(scenarios: { query: string; input: any }[]) {
    expect(resolvingFetcher).toHaveBeenCalledTimes(scenarios.length);
    scenarios.forEach((scenario, index) => {
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            index + 1,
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
                    query: scenario.query,
                    variables: { input: scenario.input },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
    });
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
        const { batchItemFailures } = await buildPointsHandler(resolvingFetcher)({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingFetcher)(approveDevice);

        expect(batchItemFailures).toEqual([]);

        testSentMutations([
            {
                query: `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
                input: {
                    id: 'user-id-from-approve-device-event',
                    award: 10,
                },
            },
            {
                query: `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
                input: {
                    id: 'device-id-from-approve-device-event',
                },
            },
        ]);
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(rejectingFetcher)(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(0);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingFetcher)(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(0);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingFetcher)(twoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(4);
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            1,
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
                    query: `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
                    variables: {
                        input: {
                            id: 'user-id-from-approve-device-event',
                            award: 10,
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            2,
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
                    query: `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
                    variables: {
                        input: {
                            id: 'device-id-from-approve-device-event',
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            3,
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
                    query: `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
                    variables: {
                        input: {
                            id: 'user-id-from-second-approve-device-event',
                            award: 10,
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            4,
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
                    query: `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
                    variables: {
                        input: {
                            id: 'device-id-from-second-approve-device-event',
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
    });

    it('should handle approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingFetcher)(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(2);
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            1,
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
                    query: `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
                    variables: {
                        input: {
                            id: 'user-id-from-approve-device-event',
                            award: 10,
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            2,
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
                    query: `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`,
                    variables: {
                        input: {
                            id: 'device-id-from-approve-device-event',
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
    });

    it('should handle delete device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingFetcher)(deleteDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(1);
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            1,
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
                    query: `
mutation T22DeleteDevice($input: T22DeleteDeviceInput!) {
    T22DeleteDevice(input: $input) {        
        id
    }
}`,
                    variables: {
                        input: {
                            id: 'device-id-from-delete-device-event',
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
    });

    it('should handle create device event and send device created mutation', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingFetcher)(createDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetcher).toHaveBeenCalledTimes(1);
        expect(resolvingFetcher).toHaveBeenNthCalledWith(
            1,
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
                    query: `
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
                    variables: {
                        input: {
                            id: 'device-id-from-create-device-event',
                            creatorID: 'user-id-from-create-device-event',
                            location: { lon: 8.860304, lat: 12.65432 },
                        },
                    },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
    });

    it('should report event as failed if the mutation was not triggered well', async () => {
        const { batchItemFailures } = await buildPointsHandler(rejectingFetcher)(createDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-create-device-event' }]);
    });
});
