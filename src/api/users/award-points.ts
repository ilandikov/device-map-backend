import { T22User } from '@mancho-school-t22/graphql-types';
import { PointsClient } from '../clients/points-client';

export async function awardPoints(points: PointsClient, input: { id: string; points: number }): Promise<T22User> {
    return await points.forDeviceApproval(input.id, input.points);
}
