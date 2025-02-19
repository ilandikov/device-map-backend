import { buildPointsHandler } from '../points-handler';
import { rejectingPointsClient, resolvingPointsClient } from '../../clients/__mocks__/points-client';
import { resolvingDevicesClient } from '../../clients/__mocks__/mock-devices-client';
import {
    approveAndDeleteDevice,
    approveDevice,
    createDevice,
    noDetails,
    twoApproveDevices,
} from './sqs-event-test-helpers';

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
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
        )(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledWith(
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            rejectingPointsClient,
            resolvingDevicesClient,
        )(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
        )(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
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

    it('should handle approve device event and skip delete device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
        )(approveAndDeleteDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );
    });

    it('should handle create device event and call the device client', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingPointsClient,
            resolvingDevicesClient,
        )(createDevice);

        expect(batchItemFailures).toEqual([]);

        const createdDevice = {
            id: 'device-id-from-create-device-event',
            creatorID: 'user-id-from-create-device-event',
            approvals: 0,
            createdDate: mockTimestamp,
            lastUpdate: mockTimestamp,
            location: { lat: 12.65432, lon: 8.860304 },
        };

        expect(resolvingDevicesClient.create).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.create).toHaveBeenNthCalledWith(1, createdDevice);
    });
});
