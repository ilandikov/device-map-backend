import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { updateOneDevice } from './update-one-device';
import { dateProvider, devicesTable, documentClient } from './common';

export async function updateAllDevices(): Promise<void> {
    const createdDate = dateProvider();
    const creatorID = '6c79b870-dda5-4fbf-95c8-51b900a39f28';

    try {
        let lastEvaluatedKey: DocumentClient.Key | undefined = undefined;

        do {
            const scanParamsWithPagination: DocumentClient.ScanInput = {
                TableName: devicesTable,
                ExclusiveStartKey: lastEvaluatedKey,
                Limit: 5,
            };

            const result = await documentClient.scan(scanParamsWithPagination).promise();

            if (!result.Items || result.Items.length === 0) {
                console.log('No devices found to update.');
                break;
            }

            for (const item of result.Items) {
                await updateOneDevice(item.id, createdDate, creatorID);
            }

            lastEvaluatedKey = result.LastEvaluatedKey;
        } while (lastEvaluatedKey);
    } catch (error) {
        console.error('Error updating devices: ', error);
    }
}
