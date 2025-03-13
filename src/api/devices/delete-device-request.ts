import { T22DeleteDeviceRequestInput } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { deleteDevice } from './delete-device';

export async function deleteDeviceRequest(
    events: EventsClient,
    input: T22DeleteDeviceRequestInput,
    identity: AppSyncIdentity,
) {
    return {
        id: await deleteDevice(events, input, identity).then((response) => response.id),
    };
}
