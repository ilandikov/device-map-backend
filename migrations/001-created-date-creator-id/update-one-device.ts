import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { devicesTable, documentClient } from './common';

export async function updateOneDevice(id: string, createdDate: number, creatorID: string): Promise<void> {
    const updatedParams: DocumentClient.UpdateItemInput = {
        TableName: devicesTable,
        Key: { id },
        ConditionExpression: 'attribute_exists(id)',
        UpdateExpression:
            'SET createdDate = if_not_exists(createdDate, :createdDate), creatorID = if_not_exists(creatorID, :creatorID)',
        ExpressionAttributeValues: {
            ':createdDate': createdDate,
            ':creatorID': creatorID,
        },
        ReturnValues: 'ALL_NEW',
    };

    try {
        await documentClient.update(updatedParams).promise();
    } catch (error: any) {
        console.error(`Error updating device with id ${id}:`, error);
    }
}
