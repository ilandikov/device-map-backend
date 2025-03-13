import { T22ApproveDeviceInput, T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DevicesClient } from '../clients/devices-client';

export async function approveDevice(
    devices: DevicesClient,
    input: T22ApproveDeviceInput,
): Promise<T22ApproveDeviceResponse> {
    const lastUpdate = Date.now();
    const deviceID = input.id;

    await devices.approve(deviceID);

    return { id: deviceID, lastUpdate };
}
