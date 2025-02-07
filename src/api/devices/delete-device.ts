import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentityCognito, AppSyncIdentityIAM } from 'aws-lambda';
import { DevicesClient } from '../clients/devices-client';
import { getUserID } from '../common/appsync-event-types';

export async function deleteDevice(
    devices: DevicesClient,
    deleteDeviceInput: T22DeleteDeviceInput,
    _identity: AppSyncIdentityCognito | AppSyncIdentityIAM,
): Promise<T22DeleteDeviceResponse> {
    await devices.delete(deleteDeviceInput.id, Date.now(), getUserID(_identity));

    return { id: deleteDeviceInput.id };
}
