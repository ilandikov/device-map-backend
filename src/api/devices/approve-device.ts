import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DBClient } from '../clients/dynamo-db';
import { getUserID } from '../common/appsync-event-types';

export default async function approveDevice(
    dbClient: DBClient,
    approveDeviceInput: T22ApproveDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    const approverID = getUserID(identity);
    const deviceID = approveDeviceInput.id;

    await dbClient.storeApproveDeviceEvent(approverID, deviceID, lastUpdate);

    // TODO
    // This should be removed and put into a queue. The approval count can be updated on the frontend,
    // we will need to answer only with the lastUpdate
    return await dbClient.approveDevice(deviceID, lastUpdate, approverID);
}
