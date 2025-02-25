import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { getUserID } from '../common/appsync-event-types';
import { EventsClient } from '../clients/events-client';

export async function deleteDevice(
    deleteDeviceInput: T22DeleteDeviceInput,
    identity: AppSyncIdentity,
    rejectingEventsClient: EventsClient,
): Promise<T22DeleteDeviceResponse> {
    await rejectingEventsClient.deleteDevice(deleteDeviceInput.id, Date.now(), getUserID(identity));

    return { id: deleteDeviceInput.id };
}
