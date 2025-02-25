import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { getUser } from '../get-user';
import { rejectingUsersClient, resolvingUsersClient } from '../../clients/__mocks__/users-client';
import { testIdentity } from '../../devices/__test__/testHelpers';

describe('getUser tests', () => {
    it('should return something', async () => {
        const result = await getUser(resolvingUsersClient, testIdentity);

        expect(result).toEqual<T22GetUserResponse>({
            user: {
                id: 'd63b43e5-b1d7-4574-b612-bb692135b820',
                points: 100500,
            },
        });

        expect(resolvingUsersClient.getUser).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.getUser).toHaveBeenNthCalledWith(1, 'd63b43e5-b1d7-4574-b612-bb692135b820');
    });

    it('should throw an error', async () => {
        const call = async () => await getUser(rejectingUsersClient, testIdentity);

        await expect(call).rejects.toThrow(new Error('Could not get user from DB'));
    });
});
