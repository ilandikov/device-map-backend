import { DBClient, listDevices } from '../list-devices';

const resolvingClient: DBClient = {
    scanFromDB: () =>
        Promise.resolve([
            { id: '123', location: { lat: 1, lon: 0 } },
            { id: '456', location: { lat: 4, lon: 5 } },
        ]),
};

const rejectingClient: DBClient = { scanFromDB: () => Promise.reject(new Error('Could not read DB')) };

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const output = await listDevices(resolvingClient);

        expect(output).toEqual([
            { id: '123', location: { lat: 1, lon: 0 } },
            { id: '456', location: { lat: 4, lon: 5 } },
        ]);
    });

    it('should throw error', async () => {
        const listDevicesCall = async () => await listDevices(rejectingClient);

        await expect(listDevicesCall).rejects.toThrow('Could not read DB');
    });
});
