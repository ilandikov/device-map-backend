import { DBClient } from '../clients/dynamo-db';

export async function listDevices(dbClient: DBClient) {
    return await dbClient.listDevices();
}
