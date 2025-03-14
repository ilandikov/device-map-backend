import { MutationSender, buildSQSConsumer, deviceEventProcessor, sendInternalMutation } from '../points-handler';
import { rejectingFetcher, resolvingFetcher } from '../../clients/__mocks__/fetcher';
import { approveDevice, createDevice, deleteDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

const resolvingMutationSender: jest.Mocked<MutationSender> = jest.fn(() => Promise.resolve());

const rejectingMutationSender: jest.Mocked<MutationSender> = jest.fn(() =>
    Promise.reject(new Error('Could not send mutation')),
);

function testSentMutations(mutations: { query: string; input: any }[]) {
    expect(resolvingMutationSender).toHaveBeenCalledTimes(mutations.length);
    mutations.forEach((mutation, index) => {
        expect(resolvingMutationSender).toHaveBeenNthCalledWith(
            index + 1,
            mutation.query,
            mutation.input,
            resolvingFetcher,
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

const mockDependency = jest.fn();

describe('build sqs consumer tests', () => {
    it('should handle event without records and not call dependencies', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            mockDependency,
            mockDependency,
            mockDependency,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
        expect(mockDependency).toHaveBeenCalledTimes(0);
    });
});

describe('points handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            deviceEventProcessor,
            resolvingFetcher,
            rejectingMutationSender,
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
            resolvingMutationSender,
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
            resolvingMutationSender,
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
            resolvingMutationSender,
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
            resolvingMutationSender,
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
