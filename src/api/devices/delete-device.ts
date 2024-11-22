import { T22DeleteDeviceInput, T22DeleteDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export default async function deleteDevice(
    dbClient: DBClient,
    deleteDeviceInput: T22DeleteDeviceInput,
): Promise<T22DeleteDeviceResponse> {
    await dbClient.deleteDevice(deleteDeviceInput.id);

    return { id: deleteDeviceInput.id };
}
