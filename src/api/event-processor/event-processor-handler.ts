import { SQSRecord } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { T22ApproveDeviceInput, T22CreateDeviceInput, T22DeleteDeviceInput } from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { DeviceEvent } from '../clients/device-event';
import { MutationSender, buildSQSConsumer } from '../common/build-sqs-consumer';
import { sendInternalMutation } from '../common/send-internal-mutation';

export const handler = chainHandlers(defaultHandler, buildSQSConsumer(deviceEventProcessor, sendInternalMutation));

export async function deviceEventProcessor(record: SQSRecord, mutationSender: MutationSender) {
    const message = JSON.parse(record.body);
    const newImage = message.detail.dynamodb.NewImage;
    const deviceEvent = DynamoDB.Converter.unmarshall(newImage);

    const deviceID = deviceEvent.deviceID;
    const userID = deviceEvent.userID.split('#')[1];

    switch (deviceEvent.event) {
        case DeviceEvent.APPROVE:
            await mutationSender<T22ApproveDeviceInput>(approveDeviceMutation, {
                id: deviceID,
            });
            break;
        case DeviceEvent.CREATE: {
            await mutationSender<T22CreateDeviceInput>(createDeviceMutation, {
                id: deviceID,
                creatorID: userID,
                location: deviceEvent.location,
            });
            break;
        }
        case DeviceEvent.DELETE:
            await mutationSender<T22DeleteDeviceInput>(deleteDeviceMutation, {
                id: deviceID,
            });
            break;
    }
}

const createDeviceMutation = `
mutation T22CreateDevice($input: T22CreateDeviceInput!) {
    T22CreateDevice(input: $input) {        
        id
        location {
            lat
            lon
        }
        createdDate
        creatorID
        approvals
        lastUpdate
    }
}`;

const approveDeviceMutation = `
mutation T22ApproveDevice($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {        
        id
    }
}`;

const deleteDeviceMutation = `
mutation T22DeleteDevice($input: T22DeleteDeviceInput!) {
    T22DeleteDevice(input: $input) {        
        id
    }
}`;
