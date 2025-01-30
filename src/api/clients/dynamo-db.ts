import { T22ApproveDeviceResponse, T22Device, T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';

export interface DBClient {
    listDevices: () => Promise<T22ListDevicesResponse>;
    createDevice: (device: T22Device) => Promise<null>;
    approveDevice: (id: string, lastUpdate: number, approverID: string) => Promise<T22ApproveDeviceResponse>;
    deleteDevice: (id: string) => Promise<null>;
    storeApproveDeviceEvent: (userID: string, deviceID: string, date: number) => Promise<null>;
}

validateEnvironmentVariables(['DEVICES_TABLE_NAME', 'DEVICE_EVENTS_TABLE_NAME']);

const { DEVICES_TABLE_NAME, DEVICE_EVENTS_TABLE_NAME } = process.env;

export const dynamoDb: DBClient = {
    listDevices: () =>
        new DocumentClient()
            .scan({ TableName: `${DEVICES_TABLE_NAME}` })
            .promise()
            .then((output) => ({
                devices: (output.Items || []) as T22Device[],
                count: output.Count || 0,
            })),
    createDevice: (device) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
                    {
                        // TODO
                        // This should be removed and put into a queue. The data can be returned from the event.
                        // Probably will need to store the device object into the event and answer with it.
                        Put: {
                            TableName: `${DEVICES_TABLE_NAME}`,
                            Item: device,
                        },
                    },
                    {
                        // This will create a CREATE event with PK=deviceID, SK=userID, so when an approval event
                        // from the same user will come, it will be rejected by ConditionExpression in the put()
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            // TODO extract function to create events, test it and move event field to enum generated from infrastructure
                            Item: {
                                userID: device.creatorID,
                                deviceID: device.id,
                                date: device.createdDate,
                                event: 'CREATE',
                            },
                        },
                    },
                ],
            })
            .promise()
            .then(),
    approveDevice: (id, lastUpdate, approverID) =>
        new DocumentClient()
            .transactWrite({
                TransactItems: [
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
                                ':approverID': approverID,
                            },
                            // TODO add a catch for this case
                            // TODO once this is moved in the queue, this check is not needed since it will already be done in storeApproveDeviceEvent()
                            ConditionExpression: 'creatorID <> :approverID',
                        },
                    },
                    {
                        Put: {
                            TableName: `${DEVICE_EVENTS_TABLE_NAME}`,
                            Item: { userID: approverID, deviceID: id, date: lastUpdate, event: 'APPROVE' },
                            // This restricts approval by user who created the device - they will already have a CREATE event
                            // with same PK (deviceID) and SK (userID).
                            ConditionExpression: 'attribute_not_exists(userID) AND attribute_not_exists(deviceID)',
                        },
                    },
                ],
            })
            .promise()
            .then(() => ({ id, lastUpdate })),
    deleteDevice: (id) =>
        new DocumentClient()
            .delete({ TableName: `${DEVICES_TABLE_NAME}`, Key: { id } })
            .promise()
            .then(),
    storeApproveDeviceEvent: () => Promise.resolve(null),
};
