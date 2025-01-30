import { getUser } from '../get-user';
import { rejectingUsersClient, resolvingUsersClient } from '../__mocks__/users-client';

describe('getUser tests', () => {
    it('should return something', async () => {
        const result = await getUser(resolvingUsersClient);

        expect(result).toEqual({
            id: 'this is a test user id with 100500 points',
            points: 100500,
        });
    });

    it('should throw an error', () => {
        const call = async () => await getUser(rejectingUsersClient);

        expect(call).rejects.toThrow('Could not get user');
    });
});
