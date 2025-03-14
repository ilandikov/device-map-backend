import { T22ApproveDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
import { approveDeviceRequest } from '../approve-device-request';
import { testIdentity, userIDFromTestIdentity } from '../../common/__mocks__/app-sync-identity-test-data';

beforeEach(() => {
    jest.clearAllMocks();
});

describe('approveDeviceRequest tests', () => {
    const approveDeviceInput = {
        id: 'approve me',
    };

    it('should report approved device id', async () => {
        const result = await approveDeviceRequest(resolvingEventsClient, approveDeviceInput, testIdentity);

        expect(result).toEqual<T22ApproveDeviceRequestResponse>({ id: 'approve me' });
        expect(resolvingEventsClient.approveDevice).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.approveDevice).toHaveBeenNthCalledWith(1, 'approve me', userIDFromTestIdentity);
    });

    it('should throw error when device table is not available', async () => {
        const call = approveDeviceRequest(rejectingEventsClient, approveDeviceInput, testIdentity);

        await expect(call).rejects.toThrow(new Error('Could not create APPROVE DEVICE event'));
    });
});
