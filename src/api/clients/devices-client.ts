import { T22Device } from '@mancho-school-t22/graphql-types';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { convertItemToDevice } from './item-to-device';

validateEnvironmentVariables(['DEVICES_TABLE_NAME', 'DEVICE_EVENTS_TABLE_NAME']);

const { DEVICES_TABLE_NAME, DEVICE_EVENTS_TABLE_NAME } = process.env;

export interface DevicesClient {
    list: () => Promise<T22Device[]>;
    create: (device: T22Device) => Promise<void>;
    approve: (id: string, lastUpdate: number, approverID: string) => Promise<void>;
    delete: (id: string, date: number, userID: string) => Promise<void>;
    get: (id: string) => Promise<T22Device>;
}

export const devicesClient: DevicesClient = {
    list: () =>
        new DocumentClient()
            .scan({ TableName: `${DEVICES_TABLE_NAME}` })
            .promise()
            .then((output) => output.Items?.map((item) => convertItemToDevice(item)) ?? []),
    create: (device) =>
        new DocumentClient()
            .put({
                TableName: `${DEVICES_TABLE_NAME}`,
                Item: device,
                ConditionExpression: 'attribute_not_exists(deviceID)',
            })
            .promise()
            .then(),
    approve: (id, lastUpdate, approverID) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
                    {
                        ConditionCheck: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Key: deviceEventKey(id, approverID, 'CREATE'),
                            // Restrict approval by user who created the device
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Item: deviceEventItem(id, approverID, lastUpdate, 'APPROVE'),
                            // Restrict a user to approve a device only once
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                    {
                        Update: {
                            TableName: `${DEVICES_TABLE_NAME}`,
                            Key: { id },
                            UpdateExpression: `
                                SET lastUpdate = :lastUpdate
                                ADD approvals :increment
                            `,
                            ExpressionAttributeValues: {
                                ':lastUpdate': lastUpdate,
                                ':increment': 1,
                            },
                        },
                    },
                ],
            })
            .promise()
            .then(),
    delete: (id, date, userID) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
                    {
                        ConditionCheck: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Key: deviceEventKey(id, userID, 'CREATE'),
                            // Restrict deletion by user who created the device
                            ConditionExpression: 'attribute_exists(deviceID) AND attribute_exists(userID)',
                        },
                    },
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Item: deviceEventItem(id, userID, date, 'DELETE'),
                            // Check device not deleted already
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                    {
                        Update: {
                            TableName: `${DEVICES_TABLE_NAME}`,
                            Key: { id },
                            UpdateExpression: 'SET #status = :newStatus, lastUpdate = :lastUpdate',
                            ExpressionAttributeNames: {
                                '#status': 'status',
                            },
                            ExpressionAttributeValues: {
                                ':newStatus': 'DELETED',
                                ':lastUpdate': date,
                            },
                        },
                    },
                ],
            })
            .promise()
            .then(),
    get: (id) =>
        new DocumentClient()
            .get({ TableName: `${DEVICES_TABLE_NAME}`, Key: { id } })
            .promise()
            // TODO remove the ! and add some graceful error management
            .then((output) => convertItemToDevice(output.Item!)),
};

// TODO move these to events-client
export function deviceEventKey(deviceID: string, userID: string, event: string) {
    return { deviceID, userID: `${event}#${userID}` };
}

export function deviceEventItem(deviceID: string, userID: string, date: number, event: string) {
    return { ...deviceEventKey(deviceID, userID, event), date, event };
}

export function createDeviceEventItem(device: T22Device) {
    return { ...deviceEventItem(device.id, device.creatorID, device.createdDate, 'CREATE'), location: device.location };
}
