import axios from 'axios';
import { T22Location } from '@mancho-school-t22/graphql-types';
import { GeoApifyResponse } from '../address/get-address';

export type GeoApifyClient = (location: T22Location) => Promise<GeoApifyResponse>;

export const geoApifyClient: GeoApifyClient = async (location) => {
    const url = `https://api.geoapify.com/v1/geocode/reverse?lat=${location.lat}&lon=${location.lon}&apiKey=8b2ff18a6cd44e7a9a916eb52cc51f8b&lang=ru`;

    const { data } = await axios.get(url, {
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    });

    return data as GeoApifyResponse;
};
