import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DevicesClient } from '../clients/devices-client';
import { getUserID } from '../common/appsync-event-types';

export async function deleteDevice(
    devices: DevicesClient,
    deleteDeviceInput: T22DeleteDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22DeleteDeviceResponse> {
    await devices.delete(deleteDeviceInput.id, Date.now(), getUserID(identity));

    return { id: deleteDeviceInput.id };
}
