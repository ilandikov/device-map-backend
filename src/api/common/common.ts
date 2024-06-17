/* External dependencies */
import moment from 'moment';

export function getCurrentTimeStamp(): number {
    return moment().utc().valueOf();
}
