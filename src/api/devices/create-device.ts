import { v4 } from 'uuid';
import {
    T22CreateDeviceInput,
    T22CreateDeviceResponse,
    T22Device,
    T22LocationInput,
} from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DevicesClient } from '../clients/devices-client';
import { getUserID } from '../common/appsync-event-types';

export async function createDevice(
    devices: DevicesClient,
    createDeviceInput: T22CreateDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceResponse> {
    const createdDate = Date.now();

    const creatorID = getUserID(identity);
    const location = createDeviceInput.location;
    const newDevice = buildDevice(createdDate, creatorID, location);

    await devices.create(newDevice);

    return { device: newDevice };
}

function buildDevice(createdDate: number, creatorID: string, location: T22LocationInput) {
    const newDevice: T22Device = {
        id: v4(),
        createdDate: createdDate,
        creatorID,
        location,
        approvals: 0,
        lastUpdate: createdDate,
    };
    return newDevice;
}
