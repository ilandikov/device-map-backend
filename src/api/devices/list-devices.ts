import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function listDevices(devices: DevicesClient): Promise<T22ListDevicesResponse> {
    const allDevices = await devices.list();
    // TODO device shall have an optional status field in the schema
    const notDeletedDevices = allDevices.filter((device) => (device as any).status !== 'DELETED');
    return { devices: notDeletedDevices, count: notDeletedDevices.length };
}
