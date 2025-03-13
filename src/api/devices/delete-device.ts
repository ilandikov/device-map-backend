import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function deleteDevice(
    devices: DevicesClient,
    input: T22DeleteDeviceInput,
): Promise<T22DeleteDeviceResponse> {
    const deviceID = input.id;
    await devices.delete(deviceID);

    return { id: deviceID };
}
