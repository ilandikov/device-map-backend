import { sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { listDevices } from './query';

describe('list devices - integration', () => {
    it('should answer to a list devices query', async () => {
        const listDevicesRequest = {
            query: listDevices,
            variables: {
                input: {},
            },
        };

        const response = await sendAppSyncRequestAsTestUser(listDevicesRequest);

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    data: null,
                    errorInfo: null,
                    errorType: 'Error',
                    locations: [
                        {
                            column: 1,
                            line: 3,
                            sourceName: null,
                        },
                    ],
                    message: 'Unsupported action.',
                    path: ['T22ListDevices'],
                },
            ],
        });
    });
});
