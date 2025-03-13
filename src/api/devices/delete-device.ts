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
    const deviceID = input.id;
    await events.deleteDevice(deviceID, getUserID(identity));
    await devices.delete(deviceID);

    return { id: deviceID };
}
