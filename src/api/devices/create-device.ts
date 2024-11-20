import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { v4 } from 'uuid';
import { T22Device, T22Location } from '@mancho-school-t22/graphql-types';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { PromiseResult } from 'aws-sdk/lib/request';
import { AWSError } from 'aws-sdk';
import { DBClient } from '../clients/db-client';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export type PutInDB = (
    putInput: DocumentClient.PutItemInput,
) => Promise<PromiseResult<DocumentClient.PutItemOutput, AWSError>>;

export default async function createDevice(location: T22Location, dbClient: DBClient): Promise<T22Device> {
    const newDevice: T22Device = {
        id: v4(),
        location,
    };

    const itemToPut = {
        TableName: DEVICES_TABLE_NAME!,
        Item: newDevice,
    };

    await dbClient.createDevice(itemToPut);

    return newDevice;
}
