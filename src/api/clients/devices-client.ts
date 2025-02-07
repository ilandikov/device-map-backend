import { T22ApproveDeviceResponse, T22Device, T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';

export interface DevicesClient {
    list: () => Promise<T22ListDevicesResponse>;
    create: (device: T22Device) => Promise<void>;
    approve: (id: string, lastUpdate: number, approverID: string) => Promise<T22ApproveDeviceResponse>;
    delete: (id: string, date: number, userID: string) => Promise<void>;
}

validateEnvironmentVariables(['DEVICES_TABLE_NAME', 'DEVICE_EVENTS_TABLE_NAME']);

const { DEVICES_TABLE_NAME, DEVICE_EVENTS_TABLE_NAME } = process.env;

function deviceEvent(deviceID: string, userID: string, date: number, event: string) {
    return { deviceID, userID: `${event}#${userID}`, date, event: 'APPROVE' };
}

export const devicesClient: DevicesClient = {
    list: () =>
        new DocumentClient()
            .scan({ TableName: `${DEVICES_TABLE_NAME}` })
            .promise()
            .then((output) => ({
                devices: (output.Items || []) as T22Device[],
                count: output.Count || 0,
            })),
    create: (device) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            // TODO extract function to create events, test it and move event field to enum generated from infrastructure
                            Item: {
                                deviceID: device.id,
                                userID: `CREATE#${device.creatorID}`,
                                date: device.createdDate,
                                event: 'CREATE',
                            },
                        },
                    },
                    {
                        // TODO
                        // This should be removed and put into a queue. The data can be returned from the event.
                        // Probably will need to store the device object into the event and answer with it.
                        Put: {
                            TableName: `${DEVICES_TABLE_NAME}`,
                            Item: device,
                        },
                    },
                ],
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
                            Key: { deviceID: id, userID: `CREATE#${approverID}` },
                            // Restrict approval by user who created the device
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Item: deviceEvent(id, approverID, lastUpdate, 'APPROVE'),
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
            .then(() => ({ id, lastUpdate })),
    delete: (id, date, userID) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
                    {
                        ConditionCheck: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Key: { deviceID: id, userID: `CREATE#${userID}` },
                            // Restrict deletion by user who created the device
                            ConditionExpression: 'attribute_exists(deviceID) AND attribute_exists(userID)',
                        },
                    },
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Item: { deviceID: id, userID: `DELETE#${userID}`, date, event: 'DELETE' },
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
};
