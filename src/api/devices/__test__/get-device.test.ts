import { T22GetDeviceResponse } from '@mancho-school-t22/graphql-types';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';
import { getDevice } from '../get-device';

describe('get device tests', () => {
    it('should return a device', async () => {
        const result = await getDevice(resolvingDevicesClient, { id: 'id-from-get-device' });

        expect(result).toEqual<T22GetDeviceResponse>({
            device: {
                id: 'id-from-get-device',
                createdDate: 1736957513373,
                lastUpdate: 1736957513373,
                creatorID: 'user-for-get-device',
                location: { lat: 7, lon: 4 },
                approvals: 0,
            },
        });
        expect(resolvingDevicesClient.get).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.get).toHaveBeenNthCalledWith(1, 'id-from-get-device');
    });

    it('should throw error when device table is not available', async () => {
        const approveDeviceCall = getDevice(rejectingDevicesClient, { id: 'from-get-device' });

        await expect(approveDeviceCall).rejects.toThrow(new Error('Could not get device from DB'));
    });
});
