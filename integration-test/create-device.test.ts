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

async function appleSauce<TResolverResponse>(request: AppSyncRequest & { resolver: keyof Mutation | keyof Query }) {
    const response = await sendAppSyncRequest(request);

    const expectedResolverResponse = response.data[request.resolver];

    expect(expectedResolverResponse).toBeTruthy();
    return expectedResolverResponse as TResolverResponse;
}

async function appleSauce2(request: AppSyncRequest) {
    const response = await sendAppSyncRequest(request);

    const expectedError = response.errors;

    expect(expectedError).toBeTruthy();
    return expectedError;
}

async function testRequestToReturnError(
    request: {
        query: string;
        input: { location: { lat: number; lon: number } };
        user: null;
    },
    error: {
        path: string[];
        data: null;
        errorType: string;
        errorInfo: null;
        locations: { line: number; column: number; sourceName: null }[];
        message: string;
    },
) {
    const response = await appleSauce2(request);
    expect(response).toEqual([error]);
}

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const testStartTime = Date.now();

        const response = await appleSauce<T22CreateDeviceResponse>({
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
