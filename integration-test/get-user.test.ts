import { sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { getUserQuery } from './query';

describe('get user - integration', () => {
    it('should answer to a get user query', async () => {
        const response = await sendAppSyncRequestAsTestUser(getUserQuery);

        console.log(JSON.stringify(response));
        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22GetUser'],
                    data: null,
                    errorType: 'Error',
                    errorInfo: null,
                    locations: [{ line: 3, column: 5, sourceName: null }],
                    message: 'DEVICES_TABLE_NAME environment variable must be provided.',
                },
            ],
        });
    });
});
