import { getUser } from '../get-user';
import { resolvingUsersClient } from '../__mocks__/users-client';

describe('getUser tests', () => {
    it('should return something', async () => {
        const result = await getUser(resolvingUsersClient);

        expect(result).toEqual({});
    });
});
