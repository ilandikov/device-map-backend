import { T22CreateDeviceResponse, T22Device } from '@mancho-school-t22/graphql-types';
import { createClient } from 'graphql-ws';
import { createDeviceMutation, onDeviceCreationSubscription } from './query';
import { getJWTToken, testUser } from './cognito-helpers';
import { sendRequestAndExpectError, sendRequestAndExpectValidResponse } from './test-helpers';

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

        const jwtToken = await getJWTToken(testUser.username, testUser.password);

        const client = createClient({
            url: process.env.APPSYNC_WEBSOCKET!,
            webSocketImpl: WebSocket,
            connectionParams: () => ({
                Authorization: jwtToken,
            }),
        });

        let subscriptionPromise = null;
        try {
            subscriptionPromise = new Promise((resolve, reject) => {
                const unsubscribe = client.subscribe(
                    {
                        query: onDeviceCreationSubscription,
                    },
                    {
                        next(response) {
                            try {
                                console.log('Received subscription event:', JSON.stringify(response));
                                unsubscribe();
                                resolve(response);
                            } catch (error) {
                                reject(error);
                            }
                        },
                        error(err) {
                            console.log('Subscription error:', err);
                            reject(err);
                        },
                        complete() {
                            console.log('Subscription completed');
                        },
                    },
                );
            });
        } catch (error) {
            console.log(error);
        }

        await new Promise((resolve) => setTimeout(resolve, 5000)); // Small delay to ensure subscription is ready

        console.log(subscriptionPromise);

        expect(1).toEqual(2);

        const response = await sendRequestAndExpectValidResponse<T22CreateDeviceResponse>({
            query: createDeviceMutation,
            input: { location: { lat: 12.65432, lon: 8.860304 } },
            resolver: 'T22CreateDevice',
            user: testUser,
        });

        testT22Device(response.device, testStartTime);

        try {
            const responseFromSubscription = Promise.race([
                subscriptionPromise,
                new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout!')), 5000)),
            ]);
            console.log('resp: ', JSON.stringify(responseFromSubscription));
        } catch (error) {
            console.log(error);
        }

        client.dispose();
    });

    it.skip('should reject a request from unauthorised user', async () => {
        await sendRequestAndExpectError(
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
