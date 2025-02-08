import { Mutation, Query, T22CreateDeviceResponse, T22Device } from '@mancho-school-t22/graphql-types';
import { createDeviceMutation } from './query';
import { AppSyncRequest, sendAppSyncRequest } from './app-sync-helpers';
import { testUser } from './cognito-helpers';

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

async function sendRequestAndValidateResponse<TResolverResponse>(
    request: AppSyncRequest & { resolver?: keyof Mutation | keyof Query },
) {
    const response = await sendAppSyncRequest(request);

    if (response.data && request.resolver && response.data[request.resolver]) {
        return response.data[request.resolver] as TResolverResponse;
    }

    console.log(JSON.stringify(response));
    expect(response).toEqual(
        'expected to get valid data, but received something else. check resolver and/or the response data. ',
    );

    // This code should never be reached, just need this to have a proper return type
    expect(1).toEqual(2);
    return null as TResolverResponse;
}

async function testRequestToReturnError(request: AppSyncRequest, error: any) {
    const response = await sendAppSyncRequest(request);

    const expectedError = response.errors;

    if (expectedError) {
        expect(expectedError).toEqual([error]);
        return;
    }

    console.log(JSON.stringify(response));
    expect(response).toEqual('expected request to fail, but it was processed well with the following answer');
}

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const testStartTime = Date.now();

        const response = await sendRequestAndValidateResponse<T22CreateDeviceResponse>({
            query: createDeviceMutation,
            input: { location: { lat: 12.65432, lon: 8.860304 } },
            resolver: 'T22CreateDevice',
            user: testUser,
        });

        testT22Device(response.device, testStartTime);
    });

    it('should reject a request from unauthorised user', async () => {
        await testRequestToReturnError(
            {
                query: createDeviceMutation,
                input: { location: { lat: 12.65432, lon: 8.860304 } },
                user: null,
            },
            {
                path: ['T22CreateDevice'],
                data: null,
                errorType: 'Unauthorized',
                errorInfo: null,
                locations: [{ line: 2, column: 5, sourceName: null }],
                message: 'Not Authorized to access T22CreateDevice on type Mutation',
            },
        );
    });
});
