import { T22DeleteDeviceRequestInput, T22DeleteDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { getUserID } from '../common/get-user-id';

export async function deleteDeviceRequest(
    events: EventsClient,
    input: T22DeleteDeviceRequestInput,
    identity: AppSyncIdentity,
): Promise<T22DeleteDeviceRequestResponse> {
    await events.deleteDevice(input.id, getUserID(identity));

    return { id: input.id };
}
