import { T22LocationInput } from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { getAddress } from './get-address';

interface AddressResolvers extends ResolverMap {
    T22GetAddress: Resolver<{ location: T22LocationInput }, { line1: string; line2: string }>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<AddressResolvers>({
        T22GetAddress: async () =>
            await getAddress(() => Promise.resolve({ line1: 'line1', line2: 'line2' }), {
                lat: 0,
                lon: 0,
            }),
    }),
);
