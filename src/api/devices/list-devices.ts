import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { PromiseResult } from 'aws-sdk/lib/request';
import { AWSError } from 'aws-sdk';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export async function listDevices() {
    const scanInput = {
        TableName: `${DEVICES_TABLE_NAME}`,
    };

    const scanFromDB: (
        scanInput: DocumentClient.ScanInput,
    ) => Promise<PromiseResult<DocumentClient.ScanOutput, AWSError>> = (scanInput: DocumentClient.ScanInput) =>
        new DocumentClient().scan(scanInput).promise();

    const fullTable = await scanFromDB(scanInput);
    console.log(fullTable);
    return fullTable.Items;
}
