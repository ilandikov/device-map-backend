import { buildPointsHandler } from '../points-handler';
import { rejectingUsersClient, resolvingUsersClient } from '../../users/__mocks__/users-client';
import { SQSEventWithoutDetail, eventWithApproveDevice, eventWithTwoApproveDevices } from './sqs-event-test-helpers';

describe('points handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle event without records', async () => {
        const eventWithoutRecords = {
            Records: [],
        };

        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(eventWithoutRecords);

        expect(batchItemFailures).toEqual([]);
    });

    it('should handle one approve device event and add points', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(eventWithApproveDevice);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.addPoints).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.addPoints).toHaveBeenCalledWith('user-id-from-approve-device-event', 10);
    });

    it('should report failed approve device event', async () => {
        const { batchItemFailures } = await buildPointsHandler(rejectingUsersClient)(eventWithApproveDevice);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-approve-device-event' }]);
    });

    it('should report unknown event', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(SQSEventWithoutDetail);

        expect(batchItemFailures).toEqual([{ itemIdentifier: 'record-with-body-without-detail' }]);
    });

    it('should handle approve device events', async () => {
        const { batchItemFailures } = await buildPointsHandler(resolvingUsersClient)(eventWithTwoApproveDevices);

        expect(batchItemFailures).toEqual([]);

        expect(resolvingUsersClient.addPoints).toHaveBeenCalledTimes(2);
        expect(resolvingUsersClient.addPoints).toHaveBeenNthCalledWith(1, 'user-id-from-approve-device-event', 10);
        expect(resolvingUsersClient.addPoints).toHaveBeenNthCalledWith(
            2,
            'user-id-from-second-approve-device-event',
            10,
        );
    });
});
