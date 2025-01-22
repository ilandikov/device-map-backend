import { resolvingClient } from '../__mocks__/dynamo-db';
import { approveDevice } from '../approve-device';

describe('approveDevice tests', () => {
    it('should report approved device id and time', async () => {
        const approveDeviceInput = {
            id: 'approve me',
        };

        const result = await approveDevice(resolvingClient, approveDeviceInput);

        expect(result).toEqual({ id: 'approve me', lastUpdate: 1783428532102 });
    });
});
