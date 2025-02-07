import { T22Device } from '@mancho-school-t22/graphql-types';
import { createDeviceMutation } from './query';
import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const testStartTime = Date.now();

        const response = await sendAppSyncRequestAsTestUser({
            query: createDeviceMutation,
            variables: { input: { location: { lat: 12.65432, lon: 8.860304 } } },
        });

        const device = response.data.T22CreateDevice.device;

        expect(device.createdDate).toBeGreaterThan(testStartTime);
        expect(device.lastUpdate).toEqual(device.createdDate);

        const UUIDv4 = new RegExp(/^[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}$/i);
        expect(device).toMatchObject<T22Device>({
            id: expect.stringMatching(UUIDv4),
            location: { lat: 12.65432, lon: 8.860304 },
            creatorID: '6c79b870-dda5-4fbf-95c8-51b900a39f28',
            createdDate: expect.anything(),
            lastUpdate: expect.anything(),
            approvals: 0,
        });
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequestAsAnonymous({
            query: createDeviceMutation,
            variables: { input: { location: { lat: 12.65432, lon: 8.860304 } } },
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22CreateDevice'],
                    data: null,
                    errorType: 'Unauthorized',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'Not Authorized to access T22CreateDevice on type Mutation',
                },
            ],
        });
    });
});
