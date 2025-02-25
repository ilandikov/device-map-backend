import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DevicesClient } from '../clients/devices-client';
import { getUserID } from '../common/appsync-event-types';
import { EventsClient } from '../clients/events-client';

export async function approveDevice(
    devices: DevicesClient,
    approveDeviceInput: T22ApproveDeviceInput,
    identity: AppSyncIdentity,
    _events: EventsClient,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    const approverID = getUserID(identity);
    const deviceID = approveDeviceInput.id;

    await devices.approve(deviceID, lastUpdate, approverID);

    return { id: deviceID, lastUpdate };
}
