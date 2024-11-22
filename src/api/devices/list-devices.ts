import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export async function listDevices(dbClient: DBClient): Promise<T22ListDevicesResponse> {
    return await dbClient.listDevices();
}
