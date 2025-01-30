import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DBClient } from '../clients/dynamo-db';
import { getCreatorID } from '../common/appsync-event-types';

export default async function approveDevice(
    dbClient: DBClient,
    approveDeviceInput: T22ApproveDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    const approverID = getCreatorID(identity);
    const deviceID = approveDeviceInput.id;

    await dbClient.storeApproveDeviceEvent(approverID, deviceID, lastUpdate);

    return await dbClient.approveDevice(deviceID, lastUpdate, approverID);
}
