/* Local dependencies */
import { AppSyncIdentity } from 'aws-lambda';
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
import { DBClient, dynamoDb } from '../clients/dynamo-db';
import createDevice from './create-device';
import deleteDevice from './delete-device';
import listDevices from './list-devices';
import approveDevice from './approve-device';

type Resolver<TInput, TOutput> = (dbClient: DBClient, input: TInput, identity: AppSyncIdentity) => Promise<TOutput>;

type DeviceResolvers = {
    T22ListDevices: Resolver<any, T22ListDevicesResponse>;
    T22CreateDevice: Resolver<T22CreateDeviceInput, T22CreateDeviceResponse>;
    T22DeleteDevice: Resolver<T22DeleteDeviceInput, T22DeleteDeviceResponse>;
    T22ApproveDevice: Resolver<T22ApproveDeviceInput, T22ApproveDeviceResponse>;
};

export const handler = chainHandlers(defaultHandler, async (event: AppSyncEvent) => {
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
});
