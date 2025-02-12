import { T22Location } from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { geoApifyClient } from '../clients/geoapify';
import { getAddress } from './get-address';

interface AddressResolvers extends ResolverMap {
    T22GetAddress: Resolver<{ location: T22Location }, { line1: string; line2: string }>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<AddressResolvers>({
        T22GetAddress: async (input) => {
            return await getAddress(geoApifyClient, input.location);
        },
    }),
);
