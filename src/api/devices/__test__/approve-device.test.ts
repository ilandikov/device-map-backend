import { T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
import { approveDevice } from '../approve-device';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';
import { testIdentity } from './testHelpers';

beforeEach(() => {
    jest.clearAllMocks();
});

const mockTimestamp = 1577836800000;

beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date(mockTimestamp));
});

afterAll(() => {
    jest.useRealTimers();
});

describe('approveDevice tests', () => {
    const approveDeviceInput = {
        id: 'approve me',
    };

    it('should report the approved device id', async () => {
        const result = await approveDevice(
            resolvingDevicesClient,
            resolvingEventsClient,
            approveDeviceInput,
            testIdentity,
        );

        expect(result).toEqual<T22ApproveDeviceResponse>({ id: 'approve me', lastUpdate: 1577836800000 });
        expect(resolvingEventsClient.approveDevice).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.approveDevice).toHaveBeenNthCalledWith(
            1,
            'approve me',
            // TODO replace this ID with something better like userIDFromTestIdentity
            'd63b43e5-b1d7-4574-b612-bb692135b820',
        );

        expect(resolvingDevicesClient.approve).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.approve).toHaveBeenCalledWith('approve me');
    });

    it('should throw error when device table is not available', async () => {
        const call = approveDevice(rejectingDevicesClient, rejectingEventsClient, approveDeviceInput, testIdentity);

        await expect(call).rejects.toThrow(new Error('Could not create APPROVE DEVICE event'));
    });
});
