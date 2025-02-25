import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { getUserQuery } from './query';
import { testUser } from './cognito-helpers';
import { sendRequestAndExpectError, sendRequestAndExpectValidResponse } from './test-helpers';

describe('get user - integration', () => {
    it('should answer to a get user query', async () => {
        const response = await sendRequestAndExpectValidResponse<T22GetUserResponse>({
            query: getUserQuery,
            input: {},
            resolver: 'T22GetUser',
            user: testUser,
        });

        expect(response).toBeTruthy();
        // @ts-expect-error
        expect(response.id).toEqual('6c79b870-dda5-4fbf-95c8-51b900a39f28');
        // @ts-expect-error
        expect(response.points).toBeGreaterThanOrEqual(0);
    });

    it('should answer to a get user query', async () => {
        await sendRequestAndExpectError(
            {
                query: getUserQuery,
                input: {},
                resolver: 'T22GetUser',
                user: null,
            },
            {
                data: null,
                errorInfo: null,
                errorType: 'Unauthorized',
                locations: [{ column: 5, line: 2, sourceName: null }],
                message: 'Not Authorized to access T22GetUser on type Query',
                path: ['T22GetUser'],
            },
        );
    });
});
