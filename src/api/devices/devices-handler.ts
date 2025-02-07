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
import { chainHandlers, defaultHandler } from '../middlewares';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { devicesClient } from '../clients/devices-client';
import { createDevice } from './create-device';
import { listDevices } from './list-devices';
import { deleteDevice } from './delete-device';
import { approveDevice } from './approve-device';
import { testIdentity } from './__test__/testHelpers';

interface DeviceResolvers extends ResolverMap {
    T22ListDevices: Resolver<any, T22ListDevicesResponse>;
    T22CreateDevice: Resolver<T22CreateDeviceInput, T22CreateDeviceResponse>;
    T22DeleteDevice: Resolver<T22DeleteDeviceInput, T22DeleteDeviceResponse>;
    T22ApproveDevice: Resolver<T22ApproveDeviceInput, T22ApproveDeviceResponse>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<DeviceResolvers>({
        T22ListDevices: async () => await listDevices(devicesClient),
        T22CreateDevice: async (input, identity) => await createDevice(devicesClient, input, identity),
        T22DeleteDevice: async (input) => await deleteDevice(devicesClient, input, testIdentity),
        T22ApproveDevice: async (input, identity) => await approveDevice(devicesClient, input, identity),
    }),
);
