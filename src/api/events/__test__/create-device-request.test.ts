import { T22CreateDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { createDeviceRequest } from '../create-device-request';
import { rejectingEventsClient, resolvingEventsClient } from '../../clients/__mocks__/events-client';
import { testIdentity, userIDFromTestIdentity } from '../../common/__mocks__/app-sync-identity-test-data';

jest.mock('uuid', () => ({
    v4: () => 'mocked id from uuid.v4()',
}));

beforeEach(() => {
    jest.clearAllMocks();
});

describe('create device request tests', () => {
    const createDeviceInput = {
        location: { lat: 1.864, lon: 9.731 },
    };

    it('should return the created device', async () => {
        const response = await createDeviceRequest(resolvingEventsClient, createDeviceInput, testIdentity);

        expect(response).toEqual<T22CreateDeviceRequestResponse>({ id: 'mocked id from uuid.v4()' });

        expect(resolvingEventsClient.createDevice).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.createDevice).toHaveBeenNthCalledWith(
            1,
            'mocked id from uuid.v4()',
            userIDFromTestIdentity,
            {
                lat: 1.864,
                lon: 9.731,
            },
        );
    });

    it('should throw error', async () => {
        const call = async () => await createDeviceRequest(rejectingEventsClient, createDeviceInput, testIdentity);

        await expect(call).rejects.toThrow('Could not create CREATE DEVICE event');
    });
});
