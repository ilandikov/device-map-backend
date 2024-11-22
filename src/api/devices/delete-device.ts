import { T22DeleteDeviceInput } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export default async function deleteDevice(_dbClient: DBClient, deleteDeviceInput: T22DeleteDeviceInput) {
    throw new Error('Not implemented. Received input: ' + JSON.stringify(deleteDeviceInput));
}
