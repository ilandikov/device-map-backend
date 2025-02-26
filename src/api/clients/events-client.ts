import { T22Device, T22Location } from '@mancho-school-t22/graphql-types';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DeviceEvent, deviceEventItem, deviceEventKey } from './device-event';

validateEnvironmentVariables(['DEVICE_EVENTS_TABLE_NAME']);

const { DEVICE_EVENTS_TABLE_NAME } = process.env;

export interface EventsClient {
    createDevice: (device: T22Device, deviceID: string, userID: string, location: T22Location) => Promise<void>;
    deleteDevice: (deviceID: string, userID: string) => Promise<void>;
    approveDevice: (deviceID: string, userID: string) => Promise<void>;
}

export const eventsClient: EventsClient = {
    createDevice: (_device, deviceID: string, userID: string, location: T22Location) =>
        new DocumentClient()
            .put({
                TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                Item: {
                    ...deviceEventItem(deviceID, userID, DeviceEvent.CREATE),
                    location: location,
                },
                ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
            })
            .promise()
            .then(),
    deleteDevice: (deviceID, userID) =>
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
                            Item: deviceEventItem(deviceID, userID, DeviceEvent.DELETE),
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
                            Item: deviceEventItem(deviceID, userID, DeviceEvent.APPROVE),
                            // Restrict a user to approve a device only once
                            ConditionExpression: 'attribute_not_exists(deviceID) AND attribute_not_exists(userID)',
                        },
                    },
                ],
            })
            .promise()
            .then(),
};
