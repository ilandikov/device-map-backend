import { T22GetDeviceResponse } from '@mancho-school-t22/graphql-types';
import { sendRequestAndExpectValidResponse } from './test-helpers';
import { getDeviceQuery } from './query';
import { testUser } from './cognito-helpers';

describe('get device - integration', () => {
    it('should answer to a get device query for an authenticated user', async () => {
        const response = await sendRequestAndExpectValidResponse<T22GetDeviceResponse>({
            query: getDeviceQuery,
            input: { id: '730e21be-5178-4ec5-8327-967185a20da9' },
            resolver: 'T22GetDevice',
            user: testUser,
        });

        expect(response).toEqual({
            device: {
                approvals: 0,
                createdDate: 1739903161085,
                creatorID: '71dcc441-3989-4b95-b36f-f2efe7f203cf',
                id: '730e21be-5178-4ec5-8327-967185a20da9',
                lastUpdate: 1740476905845,
                location: {
                    lat: 42.84267457369649,
                    lon: 74.57992672920228,
                },
            },
        });
    });

    it('should answer to a get device query for an anonymous user', async () => {
        const response = await sendRequestAndExpectValidResponse<T22GetDeviceResponse>({
            query: getDeviceQuery,
            input: { id: '730e21be-5178-4ec5-8327-967185a20da9' },
            resolver: 'T22GetDevice',
            user: null,
        });

        expect(response).toEqual({
            device: {
                approvals: 0,
                createdDate: 1739903161085,
                creatorID: '71dcc441-3989-4b95-b36f-f2efe7f203cf',
                id: '730e21be-5178-4ec5-8327-967185a20da9',
                lastUpdate: 1740476905845,
                location: {
                    lat: 42.84267457369649,
                    lon: 74.57992672920228,
                },
            },
        });
    });
});
