import { T22GetAddressResponse } from '@mancho-school-t22/graphql-types';
import { getAddressQuery } from './query';
import { testUser } from './cognito-helpers';
import { sendRequestAndExpectError, sendRequestAndExpectValidResponse } from './test-helpers';

describe('get address - integration', () => {
    it('should answer to a get address query from a user ', async () => {
        await sendRequestAndExpectError(
            {
                query: getAddressQuery,
                input: { location: { lon: 74.60261920574811, lat: 42.875352500000005 } },
                resolver: 'T22GetAddress',
                user: testUser,
            },
            {
                errorType: 'UnauthorizedException',
                message: 'Permission denied',
            },
        );
    });

    it('should answer to a get address query from anonymous ', async () => {
        const response = await sendRequestAndExpectValidResponse<T22GetAddressResponse>({
            query: getAddressQuery,
            input: { location: { lon: 74.60261920574811, lat: 42.875352500000005 } },
            resolver: 'T22GetAddress',
            user: null,
        });

        expect(response).toBeTruthy();
        expect(response).toMatchObject<T22GetAddressResponse>({
            address: { line1: 'Чуй, 120', line2: 'Первомайский, Бишкек' },
        });
    });
});
