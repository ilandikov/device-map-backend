import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { listDevices } from '../list-devices';
import { rejectingClient, resolvingClient } from '../__mocks__/dynamo-db';

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const output = await listDevices(resolvingClient);

        const expectedOutput: T22ListDevicesResponse = {
            devices: [
                { id: 'i return two devices. first...', location: { lat: 1, lon: 0 } },
                { id: '...and second', location: { lat: 4, lon: 5 } },
            ],
            count: 2,
        };

        expect(output).toEqual(expectedOutput.devices);
    });

    it('should throw error', async () => {
        const listDevicesCall = async () => await listDevices(rejectingClient);

        await expect(listDevicesCall).rejects.toThrow('Could not read DB');
    });
});
