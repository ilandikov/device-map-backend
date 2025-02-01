import { SQSEvent } from 'aws-lambda';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { resolvingUsersClient } from '../users/__mocks__/users-client';

export const handler = chainHandlers(defaultHandler, buildPointsHandler());

export function buildPointsHandler() {
    return pointsHandler;
}

export async function pointsHandler(event: SQSEvent) {
    event.Records.forEach((record) => {
        const message = JSON.parse(record.body);
        const dynamoRecord = message.detail.dynamodb;
        const newImage = dynamoRecord.NewImage;

        resolvingUsersClient.addPoints(newImage.userID.S, 10);
    });

    return Promise.resolve(null);
}
