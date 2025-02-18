import { T22Device } from '@mancho-school-t22/graphql-types';

export interface EventsClient {
    createDeviceEvent: (device: T22Device) => Promise<void>;
}
