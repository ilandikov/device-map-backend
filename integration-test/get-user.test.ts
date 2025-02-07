import { sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { getUserQuery } from './query';
import { testUser } from './cognito-helpers';

describe('get user - integration', () => {
    it('should answer to a get user query', async () => {
        const response = await sendAppSyncRequestAsTestUser(getUserQuery, testUser);

        expect(response).toBeTruthy();
        expect(response.id).toEqual('6c79b870-dda5-4fbf-95c8-51b900a39f28');
        expect(response.points).toBeGreaterThanOrEqual(0);
    });
});
