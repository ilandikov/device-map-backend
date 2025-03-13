import { T22CreateDeviceRequestResponse, T22Device, T22GetDeviceResponse } from '@mancho-school-t22/graphql-types';
import { createDeviceRequestMutation, getDeviceQuery } from './query';
import { testUser } from './cognito-helpers';
import { sendRequestAndExpectError, sendRequestAndExpectValidResponse, waitSeconds } from './test-helpers';

function testT22Device(device: T22Device, testStartTime: number) {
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
}

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const testStartTime = Date.now();

        const createDeviceResponse = await sendRequestAndExpectValidResponse<T22CreateDeviceRequestResponse>({
            query: createDeviceRequestMutation,
            input: { location: { lat: 12.65432, lon: 8.860304 } },
            resolver: 'T22CreateDeviceRequest',
            user: testUser,
        });

        await waitSeconds(5);

        const getDeviceResponse = await sendRequestAndExpectValidResponse<T22GetDeviceResponse>({
            query: getDeviceQuery,
            input: { id: createDeviceResponse.id },
            resolver: 'T22GetDevice',
            user: testUser,
        });

        testT22Device(getDeviceResponse.device, testStartTime);
    });

    it('should reject a request from unauthorised user', async () => {
        await sendRequestAndExpectError(
            {
                query: createDeviceRequestMutation,
                input: { location: { lat: 12.65432, lon: 8.860304 } },
                user: null,
            },
            {
                path: ['T22CreateDeviceRequest'],
                data: null,
                errorType: 'Unauthorized',
                errorInfo: null,
                locations: [{ line: 2, column: 5, sourceName: null }],
                message: 'Not Authorized to access T22CreateDeviceRequest on type Mutation',
            },
        );
    });
});
