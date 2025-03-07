import { T22DeviceCreatedInput } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function deviceCreated(devices: DevicesClient, input: T22DeviceCreatedInput) {
    const newDevice = input.device;
    await devices.create(newDevice);
    return newDevice;
}
