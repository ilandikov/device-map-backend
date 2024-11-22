import { T22DeleteDeviceInput } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export default async function deleteDevice(dbClient: DBClient, deleteDeviceInput: T22DeleteDeviceInput) {
    await dbClient.deleteDevice(deleteDeviceInput.id);

    return 1;
}
