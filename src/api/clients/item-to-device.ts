import { T22Device } from '@mancho-school-t22/graphql-types';

export function convertItemToDevice(item: Record<string, any>): T22Device {
    return item as T22Device;
}
