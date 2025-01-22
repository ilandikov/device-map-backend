import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentityCognito, AppSyncIdentityIAM } from 'aws-lambda';
import { DBClient } from '../clients/dynamo-db';
import { getCreatorID } from './create-device';

export default async function approveDevice(
    dbClient: DBClient,
    approveDeviceInput: T22ApproveDeviceInput,
    _identity: AppSyncIdentityCognito | AppSyncIdentityIAM,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    return await dbClient.approveDevice(approveDeviceInput.id, lastUpdate, getCreatorID(_identity));
}
