import { T22ApproveDeviceRequestInput } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { getUserID } from '../common/get-user-id';

export async function approveDeviceRequest(
    events: EventsClient,
    input: T22ApproveDeviceRequestInput,
    identity: AppSyncIdentity,
) {
    const approverID = getUserID(identity);
    const deviceID = input.id;

    await events.approveDevice(deviceID, approverID);

    return { id: deviceID };
}
