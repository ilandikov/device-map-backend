import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { getUserID } from '../common/get-user-id';
import { DevicesClient } from '../clients/devices-client';

export async function deleteDevice(
    _devices: DevicesClient,
    events: EventsClient,
    deleteDeviceInput: T22DeleteDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22DeleteDeviceResponse> {
    await events.deleteDevice(deleteDeviceInput.id, getUserID(identity));
    await _devices.delete(deleteDeviceInput.id);

    return { id: deleteDeviceInput.id };
}
