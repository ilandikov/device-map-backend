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
    const deviceID = v4();

    await events.createDevice(deviceID, getUserID(identity), createDeviceInput.location);

    // TODO this has to be removed and the only needed data to be returned is the device id, then buildDevice() has to be moved
    return { device: buildDevice(deviceID, getUserID(identity), createDeviceInput.location) };
}

export function buildDevice(id: string, creatorID: string, location: T22LocationInput): T22Device {
    console.log('Creating device at location', JSON.stringify(location));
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
