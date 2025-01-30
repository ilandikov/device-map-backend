/* Local dependencies */
import {
    T22ApproveDeviceInput,
    T22ApproveDeviceResponse,
    T22CreateDeviceInput,
    T22CreateDeviceResponse,
    T22DeleteDeviceInput,
    T22DeleteDeviceResponse,
    T22ListDevicesResponse,
} from '@mancho-school-t22/graphql-types';
import { AppSyncEvent } from '../common/appsync-event-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { dynamoDb } from '../clients/dynamo-db';
import { Resolver } from '../common/handlers';
import { createDevice } from './create-device';
import { listDevices } from './list-devices';
import { deleteDevice } from './delete-device';
import { approveDevice } from './approve-device';

export interface DeviceResolvers extends ResolverMap {
    T22ListDevices: Resolver<any, T22ListDevicesResponse>;
    T22CreateDevice: Resolver<T22CreateDeviceInput, T22CreateDeviceResponse>;
    T22DeleteDevice: Resolver<T22DeleteDeviceInput, T22DeleteDeviceResponse>;
    T22ApproveDevice: Resolver<T22ApproveDeviceInput, T22ApproveDeviceResponse>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<DeviceResolvers>({
        T22ListDevices: async (dbClient) => await listDevices(dbClient),
        T22CreateDevice: async (dbClient, input, identity) => await createDevice(dbClient, input, identity),
        T22DeleteDevice: async (dbClient, input) => await deleteDevice(dbClient, input),
        T22ApproveDevice: async (dbClient, input, identity) => await approveDevice(dbClient, input, identity),
    }),
);

export interface ResolverMap {
    [key: string]: Resolver<any, any>;
}

export function buildHandler<TResolvers extends ResolverMap>(resolvers: TResolvers) {
    return async (event: AppSyncEvent) => {
        const { info, arguments: args } = event;

        const resolver = resolvers[info.fieldName as keyof TResolvers];

        if (!resolver) {
            throw new Error('Unsupported action.');
        }

        return await resolver(dynamoDb, args.input, event.identity);
    };
}
