import { T22AwardPointsInput, T22User } from '@mancho-school-t22/graphql-types';
import { UsersClient } from '../clients/users-client';

export async function awardPoints(users: UsersClient, input: T22AwardPointsInput): Promise<T22User> {
    return await users.forDeviceApproval(input.id, input.award);
}
