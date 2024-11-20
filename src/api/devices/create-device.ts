import { v4 } from 'uuid';
import { T22Location } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export default async function createDevice(dbClient: DBClient, location: T22Location) {
    const newDevice = {
        id: v4(),
        location,
    };

    await dbClient.createDevice(newDevice);

    return newDevice;
}
