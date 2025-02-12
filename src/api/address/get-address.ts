export function getAddress(geoApifyClient: () => Promise<{ line1: string; line2: string }>) {
    return geoApifyClient();
}
