import { T22Device } from '@mancho-school-t22/graphql-types';

export enum DeviceEvent {
    CREATE = 'CREATE',
    APPROVE = 'APPROVE',
    DELETE = 'DELETE',
}

export function deviceEventKey(deviceID: string, userID: string, event: DeviceEvent) {
    return { deviceID, userID: `${event}#${userID}` };
}

export function deviceEventItem(deviceID: string, userID: string, date: number, event: DeviceEvent) {
    return { ...deviceEventKey(deviceID, userID, event), date, event };
}

export function createDeviceEventItem(device: T22Device) {
    return {
        ...deviceEventItem(device.id, device.creatorID, device.createdDate, DeviceEvent.CREATE),
        location: device.location,
    };
}
