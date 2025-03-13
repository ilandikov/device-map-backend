import { createDevice } from '../create-device';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';

const mockTimestamp = 1577857100000;

beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date(mockTimestamp));
});

afterAll(() => {
    jest.useRealTimers();
});

beforeEach(() => {
    jest.clearAllMocks();
});

describe('crete device tests', () => {
    it('should return the created device', async () => {
        const response = await createDevice(resolvingDevicesClient, {
            id: 'create me',
            creatorID: 'i created the device',
            location: { lat: 1, lon: 0 },
        });

        expect(response).toEqual({
            id: 'create me',
            createdDate: 1577857100000,
            lastUpdate: 1577857100000,
            creatorID: 'i created the device',
            location: { lat: 1, lon: 0 },
            approvals: 0,
        });

        expect(resolvingDevicesClient.create).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.create).toHaveBeenCalledWith({
            id: 'create me',
            createdDate: 1577857100000,
            lastUpdate: 1577857100000,
            creatorID: 'i created the device',
            location: { lat: 1, lon: 0 },
            approvals: 0,
        });
    });

    it('should throw error', async () => {
        const deviceCreatedCall = async () =>
            await createDevice(rejectingDevicesClient, {
                id: 'createMe',
                creatorID: 'i created you',
                location: { lat: 1, lon: 0 },
            });

        await expect(deviceCreatedCall).rejects.toThrow('Could not create device in DB');
    });
});
