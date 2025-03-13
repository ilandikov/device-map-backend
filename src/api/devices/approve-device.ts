import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { EventsClient } from '../clients/events-client';
import { DevicesClient } from '../clients/devices-client';

export async function approveDevice(
    devices: DevicesClient,
    _events: EventsClient,
    input: T22ApproveDeviceInput,
    _identity: AppSyncIdentity,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    const deviceID = input.id;

    await devices.approve(deviceID);

    return { id: deviceID, lastUpdate };
}
