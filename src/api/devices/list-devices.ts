import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { PromiseResult } from 'aws-sdk/lib/request';
import { AWSError } from 'aws-sdk';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);
const { DEVICES_TABLE_NAME } = process.env;

export type ScanFromDB = (
    scanInput: DocumentClient.ScanInput,
) => Promise<PromiseResult<DocumentClient.ScanOutput, AWSError>>;

export async function listDevices(scanFromDB: ScanFromDB) {
    const scanInput = {
        TableName: `${DEVICES_TABLE_NAME}`,
    };

    const fullTable = await scanFromDB(scanInput);
    console.log(fullTable);
    return fullTable.Items;
}
