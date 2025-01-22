import { resolvingClient } from '../__mocks__/dynamo-db';
import { approveDevice } from '../approve-device';
import { randomTimestamp } from './testHelpers';

const deviceCreationTimeStampFromBackend = randomTimestamp();

beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(deviceCreationTimeStampFromBackend));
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

        expect(result).toEqual({ id: 'approve me', lastUpdate: deviceCreationTimeStampFromBackend });
    });
});
