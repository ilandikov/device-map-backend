import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { getUserID } from '../common/get-user-id';
import { DevicesClient } from '../clients/devices-client';

export async function approveDevice(
    _devices: DevicesClient,
    events: EventsClient,
    approveDeviceInput: T22ApproveDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    const approverID = getUserID(identity);
    const deviceID = approveDeviceInput.id;

    await events.approveDevice(deviceID, approverID);
    await _devices.approve(deviceID);

    return { id: deviceID, lastUpdate };
}
