/* Local dependencies */
import { AppSyncEvent } from '../common/appsync-event-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { dynamoDb } from '../clients/dynamo-db';
import { DeviceResolvers, Resolver } from '../common/handlers';
import { createDevice } from './create-device';
import { listDevices } from './list-devices';
import { deleteDevice } from './delete-device';
import { approveDevice } from './approve-device';

export const handler = chainHandlers(
    defaultHandler,
    buildDevicesHandler<DeviceResolvers>({
        T22ListDevices: async (dbClient) => await listDevices(dbClient),
        T22CreateDevice: async (dbClient, input, identity) => await createDevice(dbClient, input, identity),
        T22DeleteDevice: async (dbClient, input) => await deleteDevice(dbClient, input),
        T22ApproveDevice: async (dbClient, input, identity) => await approveDevice(dbClient, input, identity),
    }),
);

export interface ResolverMap {
    [key: string]: Resolver<any, any>;
}

export function buildDevicesHandler<TResolvers extends ResolverMap>(deviceResolvers: TResolvers) {
    return async (event: AppSyncEvent) => {
        const { info, arguments: args } = event;

        const deviceResolver = deviceResolvers[info.fieldName as keyof TResolvers];

        if (!deviceResolver) {
            throw new Error('Unsupported action.');
        }

        return await deviceResolver(dynamoDb, args.input, event.identity);
    };
}
