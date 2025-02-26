import { deviceCreated } from '../device-created';
import { resolvingDevicesClient } from '../../clients/__mocks__/devices-client';

describe('device created tests', () => {
    it('should return the created device', async () => {
        const newDevice = {
            id: 'i return two devices. first...',
            createdDate: 1736957513373,
            lastUpdate: 1736957516684,
            creatorID: 'i created the first device',
            location: { lat: 1, lon: 0 },
            approvals: 3,
        };

        const response = await deviceCreated(resolvingDevicesClient, { device: newDevice });

        expect(response).toEqual(newDevice);

        expect(resolvingDevicesClient.create).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.create).toHaveBeenCalledWith(newDevice);
    });
});
