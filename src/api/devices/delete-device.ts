import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function deleteDevice(
    devices: DevicesClient,
    deleteDeviceInput: T22DeleteDeviceInput,
): Promise<T22DeleteDeviceResponse> {
    await devices.deleteDevice(deleteDeviceInput.id);

    return { id: deleteDeviceInput.id };
}
