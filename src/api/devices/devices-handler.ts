/* Local dependencies */
import { AppSyncEvent } from '../common/appsync-event-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { dynamoDb } from '../clients/dynamo-db';
import createDevice from './create-device';
import deleteDevice from './delete-device';
import listDevices from './list-devices';
import approveDevice from './approve-device';
import { testIdentity } from './__test__/testHelpers';

export const handler = chainHandlers(defaultHandler, async (event: AppSyncEvent) => {
    const { info, arguments: args } = event;

    switch (info.fieldName) {
        case 'T22CreateDevice':
            return await createDevice(dynamoDb, args.input, event.identity);
        case 'T22ApproveDevice':
            return await approveDevice(dynamoDb, args.input, testIdentity);
        case 'T22DeleteDevice':
            return await deleteDevice(dynamoDb, args.input);
        case 'T22ListDevices':
            return await listDevices(dynamoDb);
        default:
            throw new Error('Unsupported action.');
    }
});
