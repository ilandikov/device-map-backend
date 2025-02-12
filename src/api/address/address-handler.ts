import { T22LocationInput } from '@mancho-school-t22/graphql-types';
import axios from 'axios';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { GeoApifyResponse, getAddress } from './get-address';

interface AddressResolvers extends ResolverMap {
    T22GetAddress: Resolver<{ location: T22LocationInput }, { line1: string; line2: string }>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<AddressResolvers>({
        T22GetAddress: async (T22LocationInput) =>
            await getAddress(async (location) => {
                const url = `https://api.geoapify.com/v1/geocode/reverse?lat=${location.lat}&lon=${location.lon}&apiKey=8b2ff18a6cd44e7a9a916eb52cc51f8b&lang=ru`;

                const { data } = await axios.get(url, {
                    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                });

                return data as GeoApifyResponse;
            }, T22LocationInput.location),
    }),
);
