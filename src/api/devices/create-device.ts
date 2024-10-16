import { DynamoDB } from 'aws-sdk';
import { CreateDeviceInput } from './devices-types';

const { DEVICES_TABLE_NAME, STAGE } = process.env;

export default async function createDevice(device: CreateDeviceInput) {
    const params = {
        TableName: `${STAGE}${DEVICES_TABLE_NAME}`,
        Item: device,
    };

    try {
        return await new DynamoDB.DocumentClient().put(params).promise();
    } catch (err: any) {
        throw new Error(err.message);
    }
}
