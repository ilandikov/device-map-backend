import { T22DeviceCreatedInput } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function deviceCreated(_devices: DevicesClient, input: T22DeviceCreatedInput) {
    return Promise.resolve(input.device);
}
