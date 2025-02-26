import { v4 } from 'uuid';
import {
    T22CreateDeviceInput,
    T22CreateDeviceResponse,
    T22Device,
    T22LocationInput,
} from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { getUserID } from '../common/appsync-event-types';
import { EventsClient } from '../clients/events-client';

export async function createDevice(
    events: EventsClient,
    createDeviceInput: T22CreateDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceResponse> {
    const newDevice = buildDevice(v4(), getUserID(identity), createDeviceInput.location);

    const deviceID = newDevice.id;
    await events.createDevice(deviceID, getUserID(identity), createDeviceInput.location);

    return { device: newDevice };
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
