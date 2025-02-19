import { T22GetDeviceInput, T22GetDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function getDevice(_devices: DevicesClient, _input: T22GetDeviceInput): Promise<T22GetDeviceResponse> {
    const device = await _devices.get();
    return { device };
}
