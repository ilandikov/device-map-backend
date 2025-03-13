import { T22ApproveDeviceRequestInput } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { approveDevice } from './approve-device';

export async function approveDeviceRequest(
    events: EventsClient,
    input: T22ApproveDeviceRequestInput,
    identity: AppSyncIdentity,
) {
    return {
        id: await approveDevice(events, input, identity).then((response) => response.id),
    };
}
