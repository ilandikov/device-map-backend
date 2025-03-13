import { T22ApproveDeviceResponse } from '@mancho-school-t22/graphql-types';
import { approveDevice } from '../approve-device';
import { rejectingDevicesClient, resolvingDevicesClient } from '../../clients/__mocks__/devices-client';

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
        const result = await approveDevice(resolvingDevicesClient, approveDeviceInput);

        expect(result).toEqual<T22ApproveDeviceResponse>({ id: 'approve me', lastUpdate: 1577836800000 });

        expect(resolvingDevicesClient.approve).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.approve).toHaveBeenCalledWith('approve me');
    });

    it('should throw error when device table is not available', async () => {
        const call = approveDevice(rejectingDevicesClient, approveDeviceInput);

        await expect(call).rejects.toThrow(new Error('Could not approve device in DB'));
    });
});
