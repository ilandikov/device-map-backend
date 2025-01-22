import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export async function approveDevice(
    _dbClient: DBClient,
    _approveDeviceInput: T22ApproveDeviceInput,
): Promise<T22ApproveDeviceResponse> {
    return Promise.resolve({ id: _approveDeviceInput.id, lastUpdate: 1783428532102 });
}
