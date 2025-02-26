import { T22Device } from '@mancho-school-t22/graphql-types';

export enum DeviceEvent {
    CREATE = 'CREATE',
    APPROVE = 'APPROVE',
    DELETE = 'DELETE',
}

export function deviceEventKey(deviceID: string, userID: string, event: DeviceEvent) {
    return { deviceID, userID: `${event}#${userID}` };
}

export function deviceEventItem(deviceID: string, userID: string, event: DeviceEvent) {
    return { ...deviceEventKey(deviceID, userID, event), date: Date.now(), event };
}

export function createDeviceEventItem(device: T22Device) {
    return {
        ...deviceEventItem(device.id, device.creatorID, DeviceEvent.CREATE),
        location: device.location,
    };
}
