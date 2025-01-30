import { v4 } from 'uuid';
import { T22CreateDeviceInput, T22CreateDeviceResponse, T22Device } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DevicesClient } from '../clients/devices-client';
import { getUserID } from '../common/appsync-event-types';

export async function createDevice(
    dbClient: DevicesClient,
    createDeviceInput: T22CreateDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceResponse> {
    const createdDate = Date.now();

    const newDevice: T22Device = {
        id: v4(),
        createdDate: createdDate,
        creatorID: getUserID(identity),
        location: createDeviceInput.location,
        approvals: 0,
        lastUpdate: createdDate,
    };

    await dbClient.createDevice(newDevice);

    return { device: newDevice };
}
