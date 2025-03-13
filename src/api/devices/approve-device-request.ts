import { T22ApproveDeviceRequestInput } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { eventsClient } from '../clients/events-client';
import { approveDevice } from './approve-device';

export async function approveDeviceRequest(input: T22ApproveDeviceRequestInput, identity: AppSyncIdentity) {
    return {
        id: await approveDevice(eventsClient, input, identity).then((response) => response.id),
    };
}
