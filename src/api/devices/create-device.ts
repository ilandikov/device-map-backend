import { v4 } from 'uuid';
import { T22CreateDeviceInput, T22CreateDeviceResponse, T22Device } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DBClient } from '../clients/dynamo-db';
import { getCreatorID } from '../common/appsync-event-types';

export default async function createDevice(
    dbClient: DBClient,
    createDeviceInput: T22CreateDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceResponse> {
    const createdDate = Date.now();
    const newDevice: T22Device = {
        id: v4(),
        createdDate: createdDate,
        creatorID: getCreatorID(identity),
        // TODO refactor and set location field explicitly
        ...createDeviceInput,
        approvals: 0,
        lastUpdate: createdDate,
    };

    await dbClient.createDevice(newDevice);

    return { device: newDevice };
}
