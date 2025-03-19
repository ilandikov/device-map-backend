import { T22AwardPointsInput, T22User } from '@mancho-school-t22/graphql-types';
import { PointsClient } from '../clients/points-client';
import { UsersClient } from '../clients/users-client';

export async function awardPoints(
    _users: UsersClient,
    points: PointsClient,
    input: T22AwardPointsInput,
): Promise<T22User> {
    return await points.forDeviceApproval(input.id, input.award);
}
