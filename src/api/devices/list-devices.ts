import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function listDevices(devices: DevicesClient): Promise<T22ListDevicesResponse> {
    return await devices.listDevices();
}
