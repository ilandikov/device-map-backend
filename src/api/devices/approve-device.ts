import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export async function approveDevice(
    _dbClient: DBClient,
    approveDeviceInput: T22ApproveDeviceInput,
): Promise<T22ApproveDeviceResponse> {
    await _dbClient.approveDevice(approveDeviceInput.id);

    return Promise.resolve({ id: approveDeviceInput.id, lastUpdate: Date.now() });
}
