/* Local dependencies */
import {
    T22ApproveDeviceInput,
    T22ApproveDeviceResponse,
    T22CreateDeviceInput,
    T22CreateDeviceResponse,
    T22DeleteDeviceInput,
    T22DeleteDeviceResponse,
    T22Device,
    T22DeviceCreatedInput,
    T22DeviceCreatedInput2,
    T22GetDeviceInput,
    T22GetDeviceResponse,
    T22ListDevicesResponse,
} from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { devicesClient } from '../clients/devices-client';
import { eventsClient } from '../clients/events-client';
import { createDevice } from './create-device';
import { listDevices } from './list-devices';
import { deleteDevice } from './delete-device';
import { approveDevice } from './approve-device';
import { getDevice } from './get-device';
import { deviceCreated, deviceCreated2 } from './device-created';

interface DeviceResolvers extends ResolverMap {
    T22ListDevices: Resolver<void, T22ListDevicesResponse>;
    T22GetDevice: Resolver<T22GetDeviceInput, T22GetDeviceResponse>;
    T22CreateDevice: Resolver<T22CreateDeviceInput, T22CreateDeviceResponse>;
    T22DeleteDevice: Resolver<T22DeleteDeviceInput, T22DeleteDeviceResponse>;
    T22ApproveDevice: Resolver<T22ApproveDeviceInput, T22ApproveDeviceResponse>;
    T22DeviceCreated: Resolver<T22DeviceCreatedInput, T22Device>;
    T22DeviceCreated2: Resolver<T22DeviceCreatedInput2, T22Device>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<DeviceResolvers>({
        T22ListDevices: async () => await listDevices(devicesClient),
        T22GetDevice: async (input) => await getDevice(devicesClient, input),
        T22CreateDevice: async (input, identity) => await createDevice(eventsClient, input, identity),
        T22DeleteDevice: async (input, identity) => await deleteDevice(eventsClient, input, identity),
        T22ApproveDevice: async (input, identity) => await approveDevice(eventsClient, input, identity),
        T22DeviceCreated: async (input) => await deviceCreated(devicesClient, input),
        T22DeviceCreated2: async (input) => await deviceCreated2(devicesClient, input),
    }),
);
