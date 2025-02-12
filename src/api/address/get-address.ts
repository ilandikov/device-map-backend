import { T22Location } from '@mancho-school-t22/graphql-types';

export type GeoApifyClient = (location: T22Location) => Promise<GeoApifyResponse>;

export async function getAddress(geoApifyClient: GeoApifyClient, location: T22Location) {
    try {
        return buildMapAppAddress(await geoApifyClient(location));
    } catch (error) {
        throw new Error('Could not get address');
    }
}

// TODO this should be a T22... type
export interface MapAppAddress {
    line1: string;
    line2: string;
}

export function buildMapAppAddress(response: GeoApifyResponse): MapAppAddress {
    const geoApifyFeatures = response.features;

    if (geoApifyFeatures.length === 0) {
        return { line1: 'mapAppCouldNotRetrieveAddress', line2: '' };
    }

    const properties = geoApifyFeatures[0].properties;
    // @ts-expect-error
    const street = properties.street.replace(/ улица$/m, '').replace(/ проспект$/m, '');

    let housenumber = '';
    if (properties.housenumber) {
        housenumber = `, ${properties.housenumber}`;
    }

    let district = '';
    if (properties.district) {
        district = `${properties.district.replace(/ район$/m, '')}, `;
    }

    const city = properties.city?.replace(/^город /m, '') ?? '';
    return {
        line1: `${street}${housenumber}`,
        line2: `${district}${city}`,
    };
}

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
