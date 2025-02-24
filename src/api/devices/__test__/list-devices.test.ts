import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';
import { listDevices } from '../list-devices';

describe('list devices tests', () => {
    it('should return a list of devices that are not deleted', async () => {
        const output = await listDevices(resolvingDevicesClient);

        expect(output).toEqual<T22ListDevicesResponse>({
            devices: [
                {
                    id: 'i return two devices. first...',
                    createdDate: 1736957513373,
                    lastUpdate: 1736957516684,
                    creatorID: 'i created the first device',
                    location: { lat: 1, lon: 0 },
                    approvals: 3,
                },
                {
                    id: '...and second',
                    createdDate: 1778413427458,
                    lastUpdate: 1778413428569,
                    creatorID: 'i created the second device',
                    location: { lat: 4, lon: 5 },
                    approvals: 0,
                },
            ],
            count: 2,
        });

        expect(resolvingDevicesClient.list).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.list).toHaveBeenNthCalledWith(1);
    });

    it('should throw error', async () => {
        const listDevicesCall = async () => await listDevices(rejectingDevicesClient);

        await expect(listDevicesCall).rejects.toThrow('Could not read devices from DB');
    });
});
