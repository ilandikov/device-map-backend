import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function listDevices(dbClient: DevicesClient): Promise<T22ListDevicesResponse> {
    return await dbClient.listDevices();
}
