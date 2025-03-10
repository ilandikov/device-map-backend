import { T22Device, T22DeviceCreatedInput, T22LocationInput } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function deviceCreated(devices: DevicesClient, input: T22DeviceCreatedInput) {
    const id = input.device.id;
    const creatorID = input.device.creatorID;
    const location = input.device.location;
    const newDevice = buildDevice(id, creatorID, location);
    await devices.create(newDevice);
    return newDevice;
}

export function buildDevice(id: string, creatorID: string, location: T22LocationInput): T22Device {
    const createdDate = Date.now();
    return {
        id,
        creatorID,
        location,
        approvals: 0,
        createdDate: createdDate,
        lastUpdate: createdDate,
    };
}
