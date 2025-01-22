import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export default async function approveDevice(
    dbClient: DBClient,
    approveDeviceInput: T22ApproveDeviceInput,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    return await dbClient.approveDevice(approveDeviceInput.id, lastUpdate);
}
