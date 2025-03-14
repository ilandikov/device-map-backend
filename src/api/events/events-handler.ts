import {
    T22ApproveDeviceRequestInput,
    T22ApproveDeviceRequestResponse,
    T22CreateDeviceRequestInput,
    T22CreateDeviceRequestResponse,
    T22DeleteDeviceRequestInput,
    T22DeleteDeviceRequestResponse,
} from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { eventsClient } from '../clients/events-client';
import { createDeviceRequest } from '../devices/create-device-request';
import { approveDeviceRequest } from '../devices/approve-device-request';
import { deleteDeviceRequest } from '../devices/delete-device-request';

interface EventResolvers extends ResolverMap {
    T22CreateDeviceRequest: Resolver<T22CreateDeviceRequestInput, T22CreateDeviceRequestResponse>;
    T22ApproveDeviceRequest: Resolver<T22ApproveDeviceRequestInput, T22ApproveDeviceRequestResponse>;
    T22DeleteDeviceRequest: Resolver<T22DeleteDeviceRequestInput, T22DeleteDeviceRequestResponse>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<EventResolvers>({
        T22CreateDeviceRequest: async (input, identity) => await createDeviceRequest(eventsClient, input, identity),
        T22ApproveDeviceRequest: async (input, identity) => await approveDeviceRequest(eventsClient, input, identity),
        T22DeleteDeviceRequest: async (input, identity) => await deleteDeviceRequest(eventsClient, input, identity),
    }),
);
