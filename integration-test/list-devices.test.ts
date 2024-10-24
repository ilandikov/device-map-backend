import { sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { listDevices } from './query';

describe('list devices - integration', () => {
    it('should answer to a list devices query from a user', async () => {
        const listDevicesRequest = {
            query: listDevices,
            variables: {
                input: {},
            },
        };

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
});
