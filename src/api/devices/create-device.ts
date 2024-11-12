import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { v4 } from 'uuid';
import { T22Device, T22Location } from '@mancho-school-t22/graphql-types';
import { PutItemInput } from 'aws-sdk/clients/dynamodb';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export type PutInDB = (putItemInput: PutItemInput) => void;

export default async function createDevice(location: T22Location, putInDB: PutInDB) {
    const newDevice: T22Device = {
        id: v4(),
        location,
    };

    const itemToPut: PutItemInput = {
        TableName: DEVICES_TABLE_NAME!,
        // @ts-expect-error
        Item: newDevice,
    };

    putInDB(itemToPut);

    return newDevice;
}
