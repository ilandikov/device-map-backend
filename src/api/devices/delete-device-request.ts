import { T22DeleteDeviceRequestInput } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { eventsClient } from '../clients/events-client';
import { deleteDevice } from './delete-device';

export async function deleteDeviceRequest(input: T22DeleteDeviceRequestInput, identity: AppSyncIdentity) {
    return {
        id: await deleteDevice(eventsClient, input, identity).then((response) => response.id),
    };
}
