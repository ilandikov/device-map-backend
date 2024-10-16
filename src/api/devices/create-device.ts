import { DynamoDB } from 'aws-sdk';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { CreateDeviceInput } from './devices-types';

validateEnvironmentVariables(['DEVICES_TABLE_NAME', 'STAGE']);
const { DEVICES_TABLE_NAME, STAGE } = process.env;

export default async function createDevice(device: CreateDeviceInput) {
    const params: DynamoDB.DocumentClient.PutItemInput = {
        TableName: `${STAGE}${DEVICES_TABLE_NAME}`,
        Item: device,
    };

    try {
        return await new DynamoDB.DocumentClient().put(params).promise();
    } catch (err: any) {
        throw new Error(err.message);
    }
}
