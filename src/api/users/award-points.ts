import { T22User } from '@mancho-school-t22/graphql-types';
import { PointsClient } from '../clients/points-client';

export async function awardPoints(_points: PointsClient, _input: { id: string; points: number }): Promise<T22User> {
    return await _points.forDeviceApproval(_input.id, _input.points);
}
