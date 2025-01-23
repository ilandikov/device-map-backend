import { rejectingClient, resolvingClient } from '../__mocks__/dynamo-db';
import approveDevice from '../approve-device';
import { randomTimestamp, testIdentity } from './testHelpers';

const timestampFromBackend = randomTimestamp();

beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(timestampFromBackend));
});

afterAll(() => {
    jest.useRealTimers();
});

beforeEach(() => {
    jest.clearAllMocks();
});

describe('approveDevice tests', () => {
    it('should report approved device id and time', async () => {
        const approveDeviceInput = {
            id: 'approve me',
        };

        const result = await approveDevice(resolvingClient, approveDeviceInput, testIdentity);

        expect(result).toEqual({ id: 'approve me', lastUpdate: timestampFromBackend });
        expect(resolvingClient.approveDevice).toHaveBeenCalledTimes(1);
    });

    it('should throw error when devices table is not available', async () => {
        const approveDeviceInput = {
            id: 'iShouldBeRejected',
        };

        await expect(approveDevice(rejectingClient, approveDeviceInput, testIdentity)).rejects.toThrow(
            new Error('Could not update devices table'),
        );
    });
});
