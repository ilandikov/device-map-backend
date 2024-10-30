import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export async function listDevices() {
    const fullTable = await new DocumentClient()
        .scan({
            TableName: `${DEVICES_TABLE_NAME}`,
        })
        .promise();
    console.log(fullTable);
    return fullTable.Items;
}
