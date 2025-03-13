import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { DevicesClient } from '../clients/devices-client';

export async function deleteDevice(
    devices: DevicesClient,
    _events: EventsClient,
    input: T22DeleteDeviceInput,
    _identity: AppSyncIdentity,
): Promise<T22DeleteDeviceResponse> {
    const deviceID = input.id;
    await devices.delete(deviceID);

    return { id: deviceID };
}
