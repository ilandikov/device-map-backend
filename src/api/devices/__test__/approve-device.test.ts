import { T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';
import { approveDevice } from '../approve-device';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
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
        const result = await approveDevice(
            resolvingDevicesClient,
            approveDeviceInput,
            testIdentity,
            resolvingEventsClient,
        );

        expect(result).toEqual<T22ApproveDeviceResponse>({ id: 'approve me', lastUpdate: timestampFromBackend });
        expect(resolvingEventsClient.approveDevice).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.approveDevice).toHaveBeenNthCalledWith(
            1,
            'approve me',
            // TODO replace this ID with something better like userIDFromTestIdentity
            'd63b43e5-b1d7-4574-b612-bb692135b820',
        );
    });

    it('should throw error when device table is not available', async () => {
        const approveDeviceCall = approveDevice(
            rejectingDevicesClient,
            approveDeviceInput,
            testIdentity,
            rejectingEventsClient,
        );

        await expect(approveDeviceCall).rejects.toThrow(new Error('Could not create APPROVE DEVICE event'));
    });
});
