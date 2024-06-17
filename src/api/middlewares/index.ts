/* External dependencies */
import { Context } from 'aws-lambda';

/* Local dependencies */
import { LambdaEvents } from '../common/appsync-event-types';
import logEvent from './logEvent';

export function chainHandlers(...handlers: Function[]) {
    return async function (event: LambdaEvents, context?: Context) {
        // Execute handlers in the order provided.
        for (const handler of handlers) {
            // Pass the response event to the next handler.
            event = await handler(event, context);
        }

        return event;
    };
}

export const defaultHandler = chainHandlers(logEvent);
