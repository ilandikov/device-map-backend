import { T22GetAddressInput, T22GetAddressResponse } from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { geoApifyClient } from '../clients/geoapify';
import { getAddress } from './get-address';

interface AddressResolvers extends ResolverMap {
    T22GetAddress: Resolver<T22GetAddressInput, T22GetAddressResponse>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<AddressResolvers>({
        T22GetAddress: async (input) => await getAddress(geoApifyClient, input.location),
    }),
);
