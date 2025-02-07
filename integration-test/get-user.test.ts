import { sendAppSyncRequest } from './app-sync-helpers';
import { getUserQuery } from './query';
import { testUser } from './cognito-helpers';

describe('get user - integration', () => {
    it('should answer to a get user query', async () => {
        const response = await sendAppSyncRequest({
            query: getUserQuery,
            input: {},
            user: testUser,
        });

        expect(response.data.T22GetUser).toBeTruthy();
        expect(response.data.T22GetUser.id).toEqual('6c79b870-dda5-4fbf-95c8-51b900a39f28');
        expect(response.data.T22GetUser.points).toBeGreaterThanOrEqual(0);
    });
});
