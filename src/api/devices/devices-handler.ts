/* Local dependencies */
import { AppSyncEvent } from '../common/appsync-event-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { dynamoDb } from '../clients/dynamo-db';
import { DeviceResolvers } from '../common/handlers';
import createDevice from './create-device';
import deleteDevice from './delete-device';
import listDevices from './list-devices';
import approveDevice from './approve-device';

export const handler = chainHandlers(defaultHandler, buildDevicesHandler());

function buildDevicesHandler() {
    return async (event: AppSyncEvent) => {
        const { info, arguments: args } = event;

        const deviceResolvers: DeviceResolvers = {
            T22ListDevices: async (dbClient) => await listDevices(dbClient),
            T22CreateDevice: async (dbClient, input, identity) => await createDevice(dbClient, input, identity),
            T22DeleteDevice: async (dbClient, input) => await deleteDevice(dbClient, input),
            T22ApproveDevice: async (dbClient, input, identity) => await approveDevice(dbClient, input, identity),
        };

        const deviceResolver = deviceResolvers[info.fieldName as keyof DeviceResolvers];

        if (!deviceResolver) {
            throw new Error('Unsupported action.');
        }

        return await deviceResolver(dynamoDb, args.input, event.identity);
    };
}
