import { buildPointsHandler } from '../points-handler';
import { rejectingUsersClient, resolvingUsersClient } from '../../users/__mocks__/users-client';
import { approveDevice, noDetails, twoApproveDevices } from './sqs-event-test-helpers';

describe('points handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle event without records', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)({ Records: [] });

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(approveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.addPointsForDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.addPointsForDeviceApproval).toHaveBeenCalledWith(
            'user-id-from-approve-device-event',
            10,
            '8da602b4-56ce-494a-a1f5-9ee81c9ac30e',
        );
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(rejectingUsersClient)(approveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(noDetails);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(twoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.addPointsForDeviceApproval).toHaveBeenCalledTimes(2);
        expect(resolvingUsersClient.addPointsForDeviceApproval).toHaveBeenNthCalledWith(
            1,
            'user-id-from-approve-device-event',
            10,
            '8da602b4-56ce-494a-a1f5-9ee81c9ac30e',
        );
        expect(resolvingUsersClient.addPointsForDeviceApproval).toHaveBeenNthCalledWith(
            2,
            'user-id-from-second-approve-device-event',
            10,
            '8da602b4-56ce-494a-a1f5-9ee81c9ac30e',
        );
    });
});
