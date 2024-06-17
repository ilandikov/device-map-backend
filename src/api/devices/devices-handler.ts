/* Local dependencies */
import { AppSyncEvent } from '../common/appsync-event-types';
import { chainHandlers, defaultHandler } from '../middlewares';
import createDevice from './create-device';
import deleteDevice from './delete-device';

export const handler = chainHandlers(defaultHandler, async (event: AppSyncEvent) => {
    const { info, arguments: args } = event;

    switch (info.fieldName) {
        case 'createDevice':
            return await createDevice(args.input);
        case 'deleteDevice':
            return await deleteDevice(args.input);
        default:
            throw new Error('Unsupported action.');
    }
});
