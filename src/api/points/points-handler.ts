import { SQSEvent } from 'aws-lambda';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { resolvingUsersClient } from '../users/__mocks__/users-client';
import { UsersClient } from '../users/users-client';

export const handler = chainHandlers(defaultHandler, buildPointsHandler(resolvingUsersClient));

export function buildPointsHandler(users: UsersClient) {
    return async function (event: SQSEvent) {
        event.Records.forEach((record) => {
            const message = JSON.parse(record.body);
            const dynamoRecord = message.detail.dynamodb;
            const newImage = dynamoRecord.NewImage;

            users.addPoints(newImage.userID.S, 10);
        });

        return Promise.resolve(null);
    };
}
