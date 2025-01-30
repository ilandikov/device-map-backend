import {
    T22ApproveDeviceInput,
    T22ApproveDeviceResponse,
    T22CreateDeviceInput,
    T22CreateDeviceResponse,
    T22DeleteDeviceInput,
    T22DeleteDeviceResponse,
    T22ListDevicesResponse,
} from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DBClient } from '../clients/dynamo-db';
import { ResolverMap } from '../devices/devices-handler';

export type Resolver<TInput, TOutput> = (
    dbClient: DBClient,
    input: TInput,
    identity: AppSyncIdentity,
) => Promise<TOutput>;

export interface DeviceResolvers extends ResolverMap {
    T22ListDevices: Resolver<any, T22ListDevicesResponse>;
    T22CreateDevice: Resolver<T22CreateDeviceInput, T22CreateDeviceResponse>;
    T22DeleteDevice: Resolver<T22DeleteDeviceInput, T22DeleteDeviceResponse>;
    T22ApproveDevice: Resolver<T22ApproveDeviceInput, T22ApproveDeviceResponse>;
}
