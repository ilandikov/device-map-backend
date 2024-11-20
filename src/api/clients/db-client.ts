import { T22Device } from '@mancho-school-t22/graphql-types';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { PutInDB } from '../devices/create-device';

export interface DBClient {
    listDevices: () => Promise<T22Device[]>;
    createDevice: PutInDB;
}

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);

const { DEVICES_TABLE_NAME } = process.env;

export const dbClient: DBClient = {
    listDevices: () =>
        new DocumentClient()
            .scan({ TableName: `${DEVICES_TABLE_NAME}` })
            .promise()
            .then((output) => (output.Items || []) as T22Device[]),
    createDevice: () => Promise.resolve(undefined) as any,
};
