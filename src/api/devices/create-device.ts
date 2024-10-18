import { DynamoDB } from 'aws-sdk';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { v4 } from 'uuid';
import { DevicesGQL } from '../../../graphql';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export default async function createDevice(device: DevicesGQL.CreateDeviceInput) {
    const id = v4();
    const params: DynamoDB.DocumentClient.PutItemInput = {
        TableName: `${DEVICES_TABLE_NAME}`,
        Item: { ...device, id },
    };

    try {
        const table = new DynamoDB.DocumentClient();
        await table.put(params).promise();
        return await table
            .get({
                TableName: `${DEVICES_TABLE_NAME}`,
                Key: { id },
            })
            .promise();
    } catch (err: any) {
        throw new Error(err.message);
    }
}
