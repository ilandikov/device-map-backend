import { deviceCreated2 } from '../device-created';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';

const mockTimestamp = 1577857100000;

beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date(mockTimestamp));
});

afterAll(() => {
    jest.useRealTimers();
});

describe('device created tests', () => {
    const newDevice = {
        id: 'i return two devices. first...',
        createdDate: 1736957513373,
        lastUpdate: 1736957516684,
        creatorID: 'i created the first device',
        location: { lat: 1, lon: 0 },
        approvals: 3,
    };

    it('should return the created device', async () => {
        const response = await deviceCreated2(resolvingDevicesClient, {
            id: { device: newDevice }.device.id,
            creatorID: { device: newDevice }.device.creatorID,
            location: { device: newDevice }.device.location,
        });

        expect(response).toEqual({
            id: 'i return two devices. first...',
            createdDate: 1577857100000,
            lastUpdate: 1577857100000,
            creatorID: 'i created the first device',
            location: { lat: 1, lon: 0 },
            approvals: 0,
        });

        expect(resolvingDevicesClient.create).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.create).toHaveBeenCalledWith({
            id: 'i return two devices. first...',
            createdDate: 1577857100000,
            lastUpdate: 1577857100000,
            creatorID: 'i created the first device',
            location: { lat: 1, lon: 0 },
            approvals: 0,
        });
    });

    it('should throw error', async () => {
        const deviceCreatedCall = async () =>
            await deviceCreated2(rejectingDevicesClient, {
                id: { device: newDevice }.device.id,
                creatorID: { device: newDevice }.device.creatorID,
                location: { device: newDevice }.device.location,
            });

        await expect(deviceCreatedCall).rejects.toThrow('Could not create device in DB');
    });
});
