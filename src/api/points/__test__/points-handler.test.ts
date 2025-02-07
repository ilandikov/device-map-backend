import { buildPointsHandler } from '../points-handler';
import { rejectingUsersClient, resolvingUsersClient } from '../../users/__mocks__/users-client';
import { approveAndDeleteDevice, approveDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

describe('points handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle event without records', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingUsersClient,
            resolvingUsersClient.points,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingUsersClient,
            resolvingUsersClient.points,
        )(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.points.addPointsForDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.points.addPointsForDeviceApproval).toHaveBeenCalledWith(
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            rejectingUsersClient,
            rejectingUsersClient.points,
        )(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingUsersClient,
            resolvingUsersClient.points,
        )(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingUsersClient,
            resolvingUsersClient.points,
        )(twoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.points.addPointsForDeviceApproval).toHaveBeenCalledTimes(2);
        expect(resolvingUsersClient.points.addPointsForDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );
        expect(resolvingUsersClient.points.addPointsForDeviceApproval).toHaveBeenNthCalledWith(
            2,
            'device-id-from-second-approve-device-event',
            'user-id-from-second-approve-device-event',
            10,
        );
    });

    it('should handle approve device event and skip delete device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(
            resolvingUsersClient,
            resolvingUsersClient.points,
        )(approveAndDeleteDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.points.addPointsForDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.points.addPointsForDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'device-id-from-approve-device-event',
            'user-id-from-approve-device-event',
            10,
        );
    });
});
