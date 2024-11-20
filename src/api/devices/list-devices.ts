import { T22Device } from '@mancho-school-t22/graphql-types';

export type ScanFromDB = () => Promise<T22Device[]>;

export async function listDevices(appleSauce: { scanFromDB: ScanFromDB }) {
    return await appleSauce.scanFromDB();
}
