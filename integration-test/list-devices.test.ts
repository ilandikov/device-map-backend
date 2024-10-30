import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';
import { listDevicesRequest } from './query';

describe('list devices - integration', () => {
    it('should answer to a list devices query from a user', async () => {
        const response = await sendAppSyncRequestAsTestUser(listDevicesRequest);

        expect(response.data.T22ListDevices).toBeTruthy();
        expect(response.data.T22ListDevices.length).toEqual(expectedDevices.length);
        expect(response.data.T22ListDevices).toEqual(expect.arrayContaining(expectedDevices));
    });

    it('should answer to a list devices query from an anonymous', async () => {
        const response = await sendAppSyncRequestAsAnonymous(listDevicesRequest);

        expect(response.data.T22ListDevices).toBeTruthy();
        expect(response.data.T22ListDevices.length).toEqual(expectedDevices.length);
        expect(response.data.T22ListDevices).toEqual(expect.arrayContaining(expectedDevices));
    });
});

const expectedDevices = [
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
];
