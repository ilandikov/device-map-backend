import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { listDevicesRequest } from './query';

describe('list devices - integration', () => {
    it('should answer to a list devices query from a user', async () => {
        const response = await sendAppSyncRequestAsTestUser(listDevicesRequest);

        expect(response).toEqual({
            data: {
                T22ListDevices: [
                    {
                        id: 'dev1',
                        location: {
                            lat: 42.85862508449081,
                            lon: 74.6085298061371,
                        },
                    },
                    {
                        id: 'dev2a',
                        location: {
                            lat: 42.85883742844907,
                            lon: 74.6039915084839,
                        },
                    },
                    {
                        id: 'dev2b',
                        location: {
                            lat: 42.85883742844907,
                            lon: 74.6039915084839,
                        },
                    },
                    {
                        id: 'dev2c',
                        location: {
                            lat: 42.85883742844907,
                            lon: 74.6039915084839,
                        },
                    },
                    {
                        id: 'dev2d',
                        location: {
                            lat: 42.85883742844907,
                            lon: 74.6039915084839,
                        },
                    },
                    {
                        id: 'dev3',
                        location: {
                            lat: 42.85610049481582,
                            lon: 74.60671663284303,
                        },
                    },
                ],
            },
        });
    });

    it('should answer to a list devices query from an anonymous', async () => {
        const response = await sendAppSyncRequestAsAnonymous(listDevicesRequest);

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22ListDevices'],
                    data: null,
                    errorType: 'Unauthorized',
                    errorInfo: null,
                    locations: [{ column: 1, line: 3, sourceName: null }],
                    message: 'Not Authorized to access T22ListDevices on type Query',
                },
            ],
        });
    });
});
