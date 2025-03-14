/* Local dependencies */
import {
    T22ApproveDeviceInput,
    T22ApproveDeviceResponse,
    T22CreateDeviceInput,
    T22DeleteDeviceInput,
    T22DeleteDeviceResponse,
    T22Device,
    T22GetDeviceInput,
    T22GetDeviceResponse,
    T22ListDevicesResponse,
} from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { devicesClient } from '../clients/devices-client';
import { listDevices } from './list-devices';
import { deleteDevice } from './delete-device';
import { approveDevice } from './approve-device';
import { getDevice } from './get-device';
import { createDevice } from './create-device';

interface DeviceResolvers extends ResolverMap {
    T22ListDevices: Resolver<void, T22ListDevicesResponse>;
    T22GetDevice: Resolver<T22GetDeviceInput, T22GetDeviceResponse>;
    T22DeleteDevice: Resolver<T22DeleteDeviceInput, T22DeleteDeviceResponse>;
    T22ApproveDevice: Resolver<T22ApproveDeviceInput, T22ApproveDeviceResponse>;
    T22CreateDevice: Resolver<T22CreateDeviceInput, T22Device>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<DeviceResolvers>({
        T22ListDevices: async () => await listDevices(devicesClient),
        T22GetDevice: async (input) => await getDevice(devicesClient, input),
        T22DeleteDevice: async (input) => await deleteDevice(devicesClient, input),
        T22ApproveDevice: async (input) => await approveDevice(devicesClient, input),
        T22CreateDevice: async (input) => await createDevice(devicesClient, input),
    }),
);
