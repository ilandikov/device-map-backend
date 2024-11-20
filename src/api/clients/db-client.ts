import { T22Device } from '@mancho-school-t22/graphql-types';

export interface DBClient {
    listDevices: () => Promise<T22Device[]>;
}
