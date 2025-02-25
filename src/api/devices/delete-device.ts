import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { getUserID } from '../common/appsync-event-types';
import { EventsClient } from '../clients/events-client';

export async function deleteDevice(
    events: EventsClient,
    deleteDeviceInput: T22DeleteDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22DeleteDeviceResponse> {
    await events.deleteDevice(deleteDeviceInput.id, Date.now(), getUserID(identity));

    return { id: deleteDeviceInput.id };
}
