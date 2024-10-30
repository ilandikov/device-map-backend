import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export async function listDevices() {
    const scanInput = {
        TableName: `${DEVICES_TABLE_NAME}`,
    };

    function scanFromDB(scanInput: DocumentClient.ScanInput) {
        return new DocumentClient().scan(scanInput).promise();
    }

    const fullTable = await scanFromDB(scanInput);
    console.log(fullTable);
    return fullTable.Items;
}
