import { DynamoDB } from 'aws-sdk';
import { CreateDeviceInput } from './devices-types';

export default async function createDevice(device: CreateDeviceInput) {
    const params = {
        TableName: 'YourTableName',
        Item: device,
    };

    try {
        return await new DynamoDB.DocumentClient().put(params).promise();
    } catch (err: any) {
        throw new Error(err.message);
    }
}
