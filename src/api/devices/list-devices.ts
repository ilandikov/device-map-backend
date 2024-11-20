import { T22Device } from '@mancho-school-t22/graphql-types';

export type ScanFromDB = () => Promise<T22Device[]>;

interface DBClient {
    scanFromDB: ScanFromDB;
}

export async function listDevices(appleSauce: DBClient) {
    return await appleSauce.scanFromDB();
}
