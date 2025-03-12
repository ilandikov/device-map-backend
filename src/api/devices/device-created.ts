import { T22CreateDeviceInput, T22Device, T22LocationInput } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function deviceCreated(devices: DevicesClient, input: T22CreateDeviceInput): Promise<T22Device> {
    const newDevice = buildDevice(input.id, input.creatorID, input.location);
    await devices.create(newDevice);
    return newDevice;
}

function buildDevice(id: string, creatorID: string, location: T22LocationInput): T22Device {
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
