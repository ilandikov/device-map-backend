import { v4 } from 'uuid';
import { T22CreateDeviceInput, T22CreateDeviceResponse } from '@mancho-school-t22/graphql-types';
import { DBClient } from '../clients/dynamo-db';

export default async function createDevice(
    dbClient: DBClient,
    createDeviceInput: T22CreateDeviceInput,
): Promise<T22CreateDeviceResponse> {
    const newDevice = {
        id: v4(),
        ...createDeviceInput,
    };

    await dbClient.createDevice(newDevice);

    return { device: newDevice };
}
