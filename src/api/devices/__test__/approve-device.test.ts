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
    const approveDeviceInput = {
        id: 'approve me',
    };

    it('should report approved device id and time', async () => {
        const result = await approveDevice(resolvingClient, approveDeviceInput, testIdentity);

        expect(result).toEqual({ id: 'approve me', lastUpdate: timestampFromBackend });
        expect(resolvingClient.approveDevice).toHaveBeenCalledTimes(1);
        expect(resolvingClient.createApproveDeviceEvent).toHaveBeenCalledTimes(1);
    });

    it('should throw error when device events table is not available and not call the approve device', async () => {
        const approveDeviceCall = approveDevice(
            { ...resolvingClient, createApproveDeviceEvent: rejectingClient.createApproveDeviceEvent },
            approveDeviceInput,
            testIdentity,
        );

        await expect(approveDeviceCall).rejects.toThrow(new Error('Could not write in device events table'));
        expect(resolvingClient.approveDevice).toHaveBeenCalledTimes(0);
    });

    it('should throw error when devices table is not available but create the approve device event', async () => {
        const approveDeviceCall = approveDevice(
            { ...resolvingClient, approveDevice: rejectingClient.approveDevice },
            approveDeviceInput,
            testIdentity,
        );

        await expect(approveDeviceCall).rejects.toThrow(new Error('Could not update devices table'));
        expect(resolvingClient.createApproveDeviceEvent).toHaveBeenCalledTimes(1);
    });
});
