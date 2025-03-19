import { T22User } from '@mancho-school-t22/graphql-types';
import { awardPoints } from '../award-points';
import { resolvingPointsClient } from '../../clients/__mocks__/points-client';
import { rejectingUsersClient, resolvingUsersClient } from '../../clients/__mocks__/users-client';
import { pointsClient } from '../../clients/points-client';

describe('awardPoints tests', () => {
    const input = { id: 'grant me 12 points', award: 12 };

    it('should return the user with updated points', async () => {
        const result = await awardPoints(resolvingUsersClient, pointsClient, input);

        // TODO after points client is replaced with users client, make better data in the resolving mock
        expect(result).toEqual<T22User>({ id: 'grant me 12 points', points: 1012 });

        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenCalledTimes(1);
        expect(resolvingPointsClient.forDeviceApproval).toHaveBeenNthCalledWith(1, 'grant me 12 points', 12);
    });

    it('should throw an error', async () => {
        const call = async () => await awardPoints(rejectingUsersClient, pointsClient, input);

        await expect(call).rejects.toThrow(new Error('Could not add user points'));
    });
});
