import { approveDeviceRecord } from '../../event-processor/__mocks__/device-event-test-data';
import { resolvingMutationSender } from '../../common/__mocks__/mutation-sender';
import { approvalAwardProcessor } from '../points-handler';
import { testSentMutation } from '../../common/__test__/test-sent-mutation';
import { secondDeviceApprovalRecord } from '../__mocks__/device-approval-test-data';

beforeEach(() => {
    jest.clearAllMocks();
});

describe('device event processor tests', () => {
    it('should send an award points mutation for 10 points for device approval', async () => {
        await approvalAwardProcessor(approveDeviceRecord, resolvingMutationSender);

        testSentMutation({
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
        });
    });

    it('should send an award points mutation for 5 points for device creation', async () => {
        await approvalAwardProcessor(secondDeviceApprovalRecord, resolvingMutationSender);

        testSentMutation({
            query: `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`,
            input: {
                id: '6c79b870-dda5-4fbf-95c8-51b900a39f28',
                award: 5,
            },
        });
    });
});
