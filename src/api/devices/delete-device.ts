import { T22DeleteDeviceInput } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export default async function deleteDevice(_dbClient: DBClient, _deleteDeviceInput: T22DeleteDeviceInput) {
    return 1;
}
