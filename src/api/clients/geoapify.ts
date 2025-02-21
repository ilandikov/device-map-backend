import axios from 'axios';
import { T22Location } from '@mancho-school-t22/graphql-types';

export type GeoApifyClient = (location: T22Location) => Promise<GeoApifyResponse>;

export const geoApifyClient: GeoApifyClient = async (location) => {
    const url = `https://api.geoapify.com/v1/geocode/reverse?lat=${location.lat}&lon=${location.lon}&apiKey=8b2ff18a6cd44e7a9a916eb52cc51f8b&lang=ru`;

    const { data } = await axios.get(url, {
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    });

    return data as GeoApifyResponse;
};

export interface GeoApifyProperties {
    datasource?: any;
    timezone?: any;
    rank?: any;

    state?: string;
    name?: string;
    housenumber?: string;
    street?: string;
    district?: string;
    city?: string;
    country?: string;
    country_code?: string;
    postcode?: string;
    lon?: number;
    lat?: number;
    distance?: number;
    result_type?: string;
    formatted?: string;
    address_line1?: string;
    address_line2?: string;
    category?: string;
    plus_code?: string;
    place_id?: string;
}

export interface GeoApifyFeature {
    type?: 'Feature';
    properties: GeoApifyProperties;
    geometry?: any;
    bbox?: any;
}
export interface GeoApifyResponse {
    type?: 'FeatureCollection';
    features: GeoApifyFeature[];
    query?: {
        lat?: number;
        lon?: number;
        plus_code?: string;
    };
}
