import { getUser } from '../get-user';
import { rejectingUsersClient, resolvingUsersClient } from '../__mocks__/users-client';

describe('getUser tests', () => {
    it('should return something', async () => {
        const result = await getUser(resolvingUsersClient);

        expect(result).toEqual({});
    });

    it('should throw an error', () => {
        const call = async () => await getUser(rejectingUsersClient);

        expect(call).rejects.toThrow('Could not get user');
    });
});
