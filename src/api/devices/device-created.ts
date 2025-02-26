import { T22DeviceCreatedInput } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function deviceCreated(devices: DevicesClient, input: T22DeviceCreatedInput) {
    await devices.create(input.device);
    return Promise.resolve(input.device);
}
