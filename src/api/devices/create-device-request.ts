import { v4 } from 'uuid';
import { T22CreateDeviceRequestInput, T22CreateDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { getUserID } from '../common/appsync-event-types';
import { EventsClient } from '../clients/events-client';

export async function createDeviceRequest(
    events: EventsClient,
    createDeviceInput: T22CreateDeviceRequestInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceRequestResponse> {
    const deviceID = v4();

    await events.createDevice(deviceID, getUserID(identity), createDeviceInput.location);

    return { id: deviceID };
}
