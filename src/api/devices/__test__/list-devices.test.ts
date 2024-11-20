import { listDevices } from '../list-devices';
import { rejectingClient, resolvingClient } from '../__mocks__/db-client';

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const output = await listDevices(resolvingClient);

        expect(output).toEqual([
            { id: 'i return two devices. first...', location: { lat: 1, lon: 0 } },
            { id: '...and second', location: { lat: 4, lon: 5 } },
        ]);
    });

    it('should throw error', async () => {
        const listDevicesCall = async () => await listDevices(rejectingClient);

        await expect(listDevicesCall).rejects.toThrow('Could not read DB');
    });
});
