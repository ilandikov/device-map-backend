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
import { EventsClient } from '../clients/events-client';

export async function createDevice(
    _devices: DevicesClient,
    eventsClient: EventsClient,
    createDeviceInput: T22CreateDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceResponse> {
    const newDevice = buildDevice(v4(), Date.now(), getUserID(identity), createDeviceInput.location);

    await eventsClient.createDeviceEvent(newDevice);

    return { device: newDevice };
}

export function buildDevice(id: string, createdDate: number, creatorID: string, location: T22LocationInput): T22Device {
    return {
        id,
        createdDate,
        creatorID,
        location,
        approvals: 0,
        lastUpdate: createdDate,
    };
}
