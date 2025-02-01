import { SQSEvent } from 'aws-lambda';
import { chainHandlers, defaultHandler } from '../middlewares/index';

export const handler = chainHandlers(defaultHandler, pointsHandler);

export async function pointsHandler(_event: SQSEvent) {
    return Promise.resolve(null);
}
