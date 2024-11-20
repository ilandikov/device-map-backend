import { v4 } from 'uuid';
import { T22Location } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/db-client';

export default async function createDevice(location: T22Location, dbClient: DBClient) {
    const newDevice = {
        id: v4(),
        location,
    };

    await dbClient.createDevice(newDevice);

    return newDevice;
}
