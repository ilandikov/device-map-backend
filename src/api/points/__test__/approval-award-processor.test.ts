import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';
import { approveDeviceRecord } from '../../event-processor/__mocks__/device-event-test-data';
import { resolvingMutationSender } from '../../common/__mocks__/mutation-sender';
import { approvalAwardProcessor } from '../points-handler';
import { testSentMutation } from '../../common/__test__/test-sent-mutation';

const awardPointsMutation = `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`;

describe('device event processor tests', () => {
    const failures: SQSBatchItemFailure[] = [];

    beforeEach(() => {
        jest.clearAllMocks();
        failures.length = 0;
    });

    it('should send an award points mutation for 10 points for device approval', async () => {
        await approvalAwardProcessor(approveDeviceRecord, resolvingMutationSender);

        expect(failures).toEqual([]);

        testSentMutation({
            query: awardPointsMutation,
            input: {
                id: 'user-id-from-approve-device-event',
                award: 10,
            },
        });
    });
});
