import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { updateOneDevice } from './update-one-device';
import { devicesTable, documentClient } from './common';

export async function updateAllDevices(): Promise<void> {
    const scanParams: DocumentClient.ScanInput = {
        TableName: devicesTable,
    };

    const createdDate = new Date();
    const creatorID = '6c79b870-dda5-4fbf-95c8-51b900a39f28';

    try {
        const result = await documentClient.scan(scanParams).promise();

        if (!result.Items) {
            console.log('No devices found to update.');
            return;
        }

        for (const item of result.Items) {
            await updateOneDevice(item.id, createdDate, creatorID);
        }
    } catch (error) {
        console.error('Error updating devices: ', error);
    }
}
