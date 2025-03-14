import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { getUser } from '../get-user';
import { rejectingUsersClient, resolvingUsersClient } from '../../clients/__mocks__/users-client';
import { testIdentity, userIDFromTestIdentity } from '../../common/__mocks__/app-sync-identity-test-data';

describe('getUser tests', () => {
    it('should return something', async () => {
        const result = await getUser(resolvingUsersClient, testIdentity);

        expect(result).toEqual<T22GetUserResponse>({
            user: {
                id: userIDFromTestIdentity,
                points: 100500,
            },
        });

        expect(resolvingUsersClient.getUser).toHaveBeenCalledTimes(1);
        expect(resolvingUsersClient.getUser).toHaveBeenNthCalledWith(1, userIDFromTestIdentity);
    });

    it('should throw an error', async () => {
        const call = async () => await getUser(rejectingUsersClient, testIdentity);

        await expect(call).rejects.toThrow(new Error('Could not get user from DB'));
    });
});
