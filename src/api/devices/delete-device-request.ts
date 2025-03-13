import { T22DeleteDeviceRequestInput } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { getUserID } from '../common/get-user-id';

export async function deleteDeviceRequest(
    events: EventsClient,
    input: T22DeleteDeviceRequestInput,
    identity: AppSyncIdentity,
) {
    await events.deleteDevice(input.id, getUserID(identity));

    return { id: input.id };
}
