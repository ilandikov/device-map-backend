import { buildPointsHandler } from '../points-handler';
import { rejectingPointsClient, resolvingPointsClient } from '../../clients/__mocks__/points-client';
import { resolvingDevicesClient } from '../../clients/__mocks__/devices-client';
import { rejectingFetch, resolvingFetch } from '../../clients/__mocks__/fetch';
import { approveDevice, createDevice, deleteDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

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
            resolvingDevicesClient,
            resolvingFetch,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
            resolvingFetch,
        )(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledWith(
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );

        expect(resolvingDevicesClient.approve).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.approve).toHaveBeenCalledWith('device-id-from-approve-device-event');
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            rejectingPointsClient,
            resolvingDevicesClient,
            resolvingFetch,
        )(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
            resolvingFetch,
        )(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
            resolvingFetch,
        )(twoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(2);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(
            2,
            'device-id-from-second-approve-device-event',
            'user-id-from-second-approve-device-event',
            10,
        );
    });

    it('should handle approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
            resolvingFetch,
        )(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );
    });

    it('should handle delete device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
            resolvingFetch,
        )(deleteDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingDevicesClient.delete).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.delete).toHaveBeenNthCalledWith(1, 'device-id-from-delete-device-event');
    });

    it('should handle create device event and send device created mutation', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
            resolvingFetch,
        )(createDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingFetch).toHaveBeenCalledTimes(2);
        expect(resolvingFetch).toHaveBeenNthCalledWith(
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
                body: '{"query":"\\nmutation T22DeviceCreated($input: T22DeviceCreatedInput!) {\\n    T22DeviceCreated(input: $input) {        \\n        id\\n        location {\\n            lat\\n            lon\\n        }\\n        createdDate\\n        creatorID\\n        approvals\\n        lastUpdate\\n    }\\n}","variables":{"input":{"device":{"id":"device-id-from-create-device-event","creatorID":"user-id-from-create-device-event","location":{"lon":8.860304,"lat":12.65432},"approvals":0,"createdDate":1577836800000,"lastUpdate":1577836800000}}}}',
                protocol: 'https:',
                path: '/graphql',
            },
        );
        expect(resolvingFetch).toHaveBeenNthCalledWith(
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
                body: '{"query":"\\nmutation T22DeviceCreated2($input: T22DeviceCreatedInput2!) {\\n    T22DeviceCreated2(input: $input) {        \\n        id\\n        location {\\n            lat\\n            lon\\n        }\\n        createdDate\\n        creatorID\\n        approvals\\n        lastUpdate\\n    }\\n}","variables":{"input":{"id":"device-id-from-create-device-event","creatorID":"user-id-from-create-device-event","location":{"lon":8.860304,"lat":12.65432}}}}',
                protocol: 'https:',
                path: '/graphql',
            },
        );
    });

    it('should not report event as failed if the mutation was not triggered well', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
            rejectingFetch,
        )(createDevice);

        expect(batchItemFailures).toEqual([]);
    });
});
