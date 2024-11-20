import { DBClient } from '../clients/db-client';

export async function listDevices(dbClient: DBClient) {
    return await dbClient.listDevices();
}
