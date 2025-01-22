import { rejectingClient, resolvingClient } from '../__mocks__/dynamo-db';
import { approveDevice } from '../approve-device';
import { randomTimestamp } from './testHelpers';

const timestampFromBackend = randomTimestamp();

beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(timestampFromBackend));
});

afterEach(() => {
    jest.useRealTimers();
});

describe('approveDevice tests', () => {
    it('should report approved device id and time', async () => {
        const approveDeviceInput = {
            id: 'approve me',
        };

        const result = await approveDevice(resolvingClient, approveDeviceInput);

        expect(result).toEqual({ id: 'approve me', lastUpdate: timestampFromBackend });
    });

    it.failing('should throw error', async () => {
        const approveDeviceInput = {
            id: 'iShouldBeRejected',
        };

        await expect(approveDevice(rejectingClient, approveDeviceInput)).rejects.toThrow(
            new Error('Could not update in DB'),
        );
    });
});
