import { SQSRecord } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { T22AwardPointsInput } from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { MutationSender, buildSQSConsumer } from '../common/build-sqs-consumer';
import { DeviceEvent } from '../clients/device-event';
import { sendInternalMutation } from '../common/send-internal-mutation';

export const handler = chainHandlers(defaultHandler, buildSQSConsumer(approvalAwardProcessor, sendInternalMutation));

export async function approvalAwardProcessor(record: SQSRecord, mutationSender: MutationSender) {
    const message = JSON.parse(record.body);

    if (message.detail.eventName !== 'INSERT') {
        const newImage = message.detail.dynamodb.NewImage;
        const device = DynamoDB.Converter.unmarshall(newImage);

        await mutationSender<T22AwardPointsInput>(awardPointsMutation, {
            id: device.creatorID,
            award: 5,
        });

        return;
    }

    const newImage = message.detail.dynamodb.NewImage;
    const deviceEvent = DynamoDB.Converter.unmarshall(newImage);
    const userID = deviceEvent.userID.split('#')[1];

    switch (deviceEvent.event) {
        case DeviceEvent.APPROVE:
            await mutationSender<T22AwardPointsInput>(awardPointsMutation, {
                id: userID,
                award: 10,
            });
            break;
    }
}

const awardPointsMutation = `
mutation T22AwardPoints($input: T22AwardPointsInput!) {
    T22AwardPoints(input: $input) {        
        id
        points
    }
}`;
