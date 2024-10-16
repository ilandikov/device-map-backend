import { DynamoDB } from 'aws-sdk';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DevicesGQL } from '../../../graphql';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export default async function createDevice(device: DevicesGQL.CreateDeviceInput) {
    const params: DynamoDB.DocumentClient.PutItemInput = {
        TableName: `${DEVICES_TABLE_NAME}`,
        Item: device,
    };

    try {
        return await new DynamoDB.DocumentClient().put(params).promise();
    } catch (err: any) {
        throw new Error(err.message);
    }
}
