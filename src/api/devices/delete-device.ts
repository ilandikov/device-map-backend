import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { getUserID } from '../common/get-user-id';
import { DevicesClient } from '../clients/devices-client';

export async function deleteDevice(
    devices: DevicesClient,
    events: EventsClient,
    input: T22DeleteDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22DeleteDeviceResponse> {
    await events.deleteDevice(input.id, getUserID(identity));
    await devices.delete(input.id);

    return { id: input.id };
}
