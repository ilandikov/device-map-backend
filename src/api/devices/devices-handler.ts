/* Local dependencies */
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { AppSyncEvent } from '../common/appsync-event-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import createDevice from './create-device';
import deleteDevice from './delete-device';
import { listDevices } from './list-devices';

export const handler = chainHandlers(defaultHandler, async (event: AppSyncEvent) => {
    const { info, arguments: args } = event;

    switch (info.fieldName) {
        case 'T22CreateDevice':
            return await createDevice(args, (putInput) => new DocumentClient().put(putInput).promise());
        case 'deleteDevice':
            return await deleteDevice(args.input);
        case 'T22ListDevices':
            return await listDevices((scanInput) => new DocumentClient().scan(scanInput).promise());
        default:
            throw new Error('Unsupported action.');
    }
});
