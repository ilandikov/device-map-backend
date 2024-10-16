import { DynamoDB } from 'aws-sdk';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DevicesGQL } from '../../../integration-test/create-device.test';

validateEnvironmentVariables(['DEVICES_TABLE_NAME', 'STAGE']);
const { DEVICES_TABLE_NAME, STAGE } = process.env;

export default async function createDevice(device: DevicesGQL.CreateDeviceInput) {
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
