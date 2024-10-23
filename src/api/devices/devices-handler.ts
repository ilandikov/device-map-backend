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
        case 'T22ListDevices':
            return [
                { id: 'dev1', location: { lat: 42.85862508449081, lon: 74.6085298061371 } },
                { id: 'dev2a', location: { lat: 42.85883742844907, lon: 74.6039915084839 } },
                { id: 'dev2b', location: { lat: 42.85883742844907, lon: 74.6039915084839 } },
                { id: 'dev2c', location: { lat: 42.85883742844907, lon: 74.6039915084839 } },
                { id: 'dev2d', location: { lat: 42.85883742844907, lon: 74.6039915084839 } },
                { id: 'dev3', location: { lat: 42.85610049481582, lon: 74.60671663284303 } },
            ];
        default:
            throw new Error('Unsupported action.');
    }
});
