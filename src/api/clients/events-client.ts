import { T22Device } from '@mancho-school-t22/graphql-types';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';

validateEnvironmentVariables(['DEVICE_EVENTS_TABLE_NAME']);

const { DEVICE_EVENTS_TABLE_NAME } = process.env;

export interface EventsClient {
    createDevice: (device: T22Device) => Promise<void>;
    deleteDevice: (deviceID: string, date: number, userID: string) => Promise<void>;
    approveDevice: (deviceID: string, userID: string) => Promise<void>;
}

export enum DeviceEvent {
    CREATE = 'CREATE',
    APPROVE = 'APPROVE',
    DELETE = 'DELETE',
}

export const eventsClient: EventsClient = {
    createDevice: (device) =>
        new DocumentClient()
            .put({
                TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                Item: createDeviceEventItem(device),
                ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
            })
            .promise()
            .then(),
    deleteDevice: (deviceID, date, userID) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
                    {
                        ConditionCheck: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Key: deviceEventKey(deviceID, userID, DeviceEvent.CREATE),
                            // Restrict deletion by user who created the device
                            ConditionExpression: 'attribute_exists(deviceID) AND attribute_exists(userID)',
                        },
                    },
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Item: deviceEventItem(deviceID, userID, date, DeviceEvent.DELETE),
                            // Check device not deleted already
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                ],
            })
            .promise()
            .then(),
    approveDevice: (deviceID, userID) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
                    {
                        ConditionCheck: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Key: deviceEventKey(deviceID, userID, DeviceEvent.CREATE),
                            // Restrict approval by user who created the device
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Item: deviceEventItem(deviceID, userID, Date.now(), DeviceEvent.APPROVE),
                            // Restrict a user to approve a device only once
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                ],
            })
            .promise()
            .then(),
};

function deviceEventKey(deviceID: string, userID: string, event: DeviceEvent) {
    return { deviceID, userID: `${event}#${userID}` };
}

function deviceEventItem(deviceID: string, userID: string, date: number, event: DeviceEvent) {
    return { ...deviceEventKey(deviceID, userID, event), date, event };
}

function createDeviceEventItem(device: T22Device) {
    return {
        ...deviceEventItem(device.id, device.creatorID, device.createdDate, DeviceEvent.CREATE),
        location: device.location,
    };
}
