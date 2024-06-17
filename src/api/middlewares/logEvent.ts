/* Local dependencies */
import { CdkCustomResourceEvent } from 'aws-lambda';
import { AppSyncEvent, CognitoEvent } from '../common/appsync-event-types';

/*
 * `logEvent` logs the incoming AppSync `event`.
 */
export default async function logEvent(event: AppSyncEvent & CognitoEvent & CdkCustomResourceEvent) {
    const eventName = event.info ? event.info.fieldName : event.triggerSource;

    console.log(`event: ${eventName}`, event);

    return event;
}
