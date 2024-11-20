/* Local dependencies */
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { T22Device } from '@mancho-school-t22/graphql-types';
import { AppSyncEvent } from '../common/appsync-event-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { DBClient } from '../clients/db-client';
import createDevice from './create-device';
import deleteDevice from './delete-device';
import { listDevices } from './list-devices';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);

export const handler = chainHandlers(defaultHandler, async (event: AppSyncEvent) => {
    const { info, arguments: args } = event;

    const { DEVICES_TABLE_NAME } = process.env;

    const dbClient: DBClient = {
        listDevices: () =>
            new DocumentClient()
                .scan({ TableName: `${DEVICES_TABLE_NAME}` })
                .promise()
                .then((output) => (output.Items || []) as T22Device[]),
    };

    switch (info.fieldName) {
        case 'T22CreateDevice':
            return await createDevice(args, (putInput) => new DocumentClient().put(putInput).promise());
        case 'deleteDevice':
            return await deleteDevice(args.input);
        case 'T22ListDevices':
            return await listDevices(dbClient);
        default:
            throw new Error('Unsupported action.');
    }
});
