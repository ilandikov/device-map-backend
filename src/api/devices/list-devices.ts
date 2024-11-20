import { T22Device } from '@mancho-school-t22/graphql-types';

export interface DBClient {
    scanFromDB: () => Promise<T22Device[]>;
}

export async function listDevices(appleSauce: DBClient) {
    return await appleSauce.scanFromDB();
}
