import { buildSQSConsumer, deviceEventProcessor, sendInternalMutation } from '../points-handler';
import { rejectingFetcher, resolvingFetcher } from '../../clients/__mocks__/fetcher';
import { approveDevice, createDevice, deleteDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

function testSentMutations(mutations: { query: string; input: any }[]) {
    expect(resolvingFetcher).toHaveBeenCalledTimes(mutations.length);
    mutations.forEach((mutation, index) => {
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
                    query: mutation.query,
                    variables: { input: mutation.input },
                }),
                protocol: 'https:',
                path: '/graphql',
            },
        );
    });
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

describe('points handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle event without records', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            resolvingFetcher,
            sendInternalMutation,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            rejectingFetcher,
            sendInternalMutation,
        )(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);

        testSentMutations([]);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            resolvingFetcher,
            sendInternalMutation,
        )(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);

        testSentMutations([]);
    });

    it('should send two award points and two approve device mutations', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            resolvingFetcher,
            sendInternalMutation,
        )(twoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        testSentMutations([
            {
                query: awardPointsMutation,
                input: {
                    id: 'user-id-from-approve-device-event',
                    award: 10,
                },
            },
            {
                query: awardPointsMutation,
                input: {
                    id: 'user-id-from-second-approve-device-event',
                    award: 10,
                },
            },
            {
                query: approveDeviceMutation,
                input: {
                    id: 'device-id-from-approve-device-event',
                },
            },
            {
                query: approveDeviceMutation,
                input: {
                    id: 'device-id-from-second-approve-device-event',
                },
            },
        ]);
    });

    it('should send an award points and an approve device mutation', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            resolvingFetcher,
            sendInternalMutation,
        )(approveDevice);

        expect(batchItemFailures).toEqual([]);

        testSentMutations([
            {
                query: awardPointsMutation,
                input: {
                    id: 'user-id-from-approve-device-event',
                    award: 10,
                },
            },
            {
                query: approveDeviceMutation,
                input: {
                    id: 'device-id-from-approve-device-event',
                },
            },
        ]);
    });

    it('should send delete device mutation', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            resolvingFetcher,
            sendInternalMutation,
        )(deleteDevice);

        expect(batchItemFailures).toEqual([]);
        testSentMutations([
            {
                query: deleteDeviceMutation,
                input: {
                    id: 'device-id-from-delete-device-event',
                },
            },
        ]);
    });

    it('should send create device mutation', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            resolvingFetcher,
            sendInternalMutation,
        )(createDevice);

        expect(batchItemFailures).toEqual([]);

        testSentMutations([
            {
                query: createDeviceMutation,
                input: {
                    id: 'device-id-from-create-device-event',
                    creatorID: 'user-id-from-create-device-event',
                    location: { lon: 8.860304, lat: 12.65432 },
                },
            },
        ]);
    });

    it('should report event as failed if the mutation was not triggered well', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            rejectingFetcher,
            sendInternalMutation,
        )(createDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-create-device-event' }]);
    });
});
