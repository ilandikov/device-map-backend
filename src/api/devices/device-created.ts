import { T22DeviceCreatedInput } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';
import { buildDevice } from './create-device';

export async function deviceCreated(devices: DevicesClient, input: T22DeviceCreatedInput) {
    const newDevice = buildDevice(input.device.id, input.device.creatorID, input.device.location);
    await devices.create(newDevice);
    return newDevice;
}
