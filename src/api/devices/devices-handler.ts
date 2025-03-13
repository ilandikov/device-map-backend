/* Local dependencies */
import {
    T22ApproveDeviceInput,
    T22ApproveDeviceRequestInput,
    T22ApproveDeviceRequestResponse,
    T22ApproveDeviceResponse,
    T22CreateDeviceInput,
    T22CreateDeviceRequestInput,
    T22CreateDeviceRequestResponse,
    T22DeleteDeviceInput,
    T22DeleteDeviceRequestInput,
    T22DeleteDeviceRequestResponse,
    T22DeleteDeviceResponse,
    T22Device,
    T22GetDeviceInput,
    T22GetDeviceResponse,
    T22ListDevicesResponse,
} from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { devicesClient } from '../clients/devices-client';
import { eventsClient } from '../clients/events-client';
import { createDeviceRequest } from './create-device-request';
import { listDevices } from './list-devices';
import { deleteDevice } from './delete-device';
import { approveDevice } from './approve-device';
import { getDevice } from './get-device';
import { createDevice } from './create-device';
import { approveDeviceRequest } from './approve-device-request';
import { deleteDeviceRequest } from './delete-device-request';

interface DeviceResolvers extends ResolverMap {
    T22ListDevices: Resolver<void, T22ListDevicesResponse>;
    T22GetDevice: Resolver<T22GetDeviceInput, T22GetDeviceResponse>;
    T22CreateDeviceRequest: Resolver<T22CreateDeviceRequestInput, T22CreateDeviceRequestResponse>;
    T22ApproveDeviceRequest: Resolver<T22ApproveDeviceRequestInput, T22ApproveDeviceRequestResponse>;
    T22DeleteDeviceRequest: Resolver<T22DeleteDeviceRequestInput, T22DeleteDeviceRequestResponse>;
    T22DeleteDevice: Resolver<T22DeleteDeviceInput, T22DeleteDeviceResponse>;
    T22ApproveDevice: Resolver<T22ApproveDeviceInput, T22ApproveDeviceResponse>;
    T22CreateDevice: Resolver<T22CreateDeviceInput, T22Device>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<DeviceResolvers>({
        T22ListDevices: async () => await listDevices(devicesClient),
        T22GetDevice: async (input) => await getDevice(devicesClient, input),
        T22CreateDeviceRequest: async (input, identity) => await createDeviceRequest(eventsClient, input, identity),
        T22ApproveDeviceRequest: async (input, identity) => await approveDeviceRequest(eventsClient, input, identity),
        T22DeleteDeviceRequest: async (input, identity) => await deleteDeviceRequest(eventsClient, input, identity),
        T22DeleteDevice: async (input, identity) => await deleteDevice(devicesClient, eventsClient, input, identity),
        T22ApproveDevice: async (input, identity) => await approveDevice(devicesClient, eventsClient, input, identity),
        T22CreateDevice: async (input) => await createDevice(devicesClient, input),
    }),
);
