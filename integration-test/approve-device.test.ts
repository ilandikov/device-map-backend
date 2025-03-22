import {
    T22ApproveDeviceRequestResponse,
    T22CreateDeviceRequestResponse,
    T22DeleteDeviceRequestResponse,
    T22GetDeviceResponse,
    T22GetUserResponse,
} from '@mancho-school-t22/graphql-types';
import {
    approveDeviceRequestMutation,
    createDeviceRequestMutation,
    deleteDeviceRequestMutation,
    getDeviceQuery,
    getUserQuery,
} from './query';
import { User, anotherTestUser, testUser, thirdTestUser } from './cognito-helpers';
import { sendRequestAndExpectError, sendRequestAndExpectValidResponse, waitSeconds } from './test-helpers';

async function getUserPoints(user: User) {
    const response = await sendRequestAndExpectValidResponse<T22GetUserResponse>({
        query: getUserQuery,
        input: {},
        resolver: 'T22GetUser',
        user,
    });

    return response.user.points;
}

async function testUserPointsIncrease(user: User, previousUserPoints: number, increase: number) {
    const anotherUserPointsAfterApproval = await getUserPoints(user);
    expect(anotherUserPointsAfterApproval).toEqual(previousUserPoints + increase);
}

async function testDeviceApprovals(deviceID: string, expectedDeviceApprovals: number) {
    const { device: approvedDevice } = await sendRequestAndExpectValidResponse<T22GetDeviceResponse>({
        query: getDeviceQuery,
        input: { id: deviceID },
        resolver: 'T22GetDevice',
        user: null,
    });
    expect(approvedDevice.approvals).toEqual(expectedDeviceApprovals);
}

describe('approve device - integration', () => {
    let createdDeviceId = '';

    beforeEach(async () => {
        const createDeviceResponse = await sendRequestAndExpectValidResponse<T22CreateDeviceRequestResponse>({
            query: createDeviceRequestMutation,
            input: { location: { lat: 12.65432, lon: 8.860304 } },
            resolver: 'T22CreateDeviceRequest',
            user: testUser,
        });

        createdDeviceId = createDeviceResponse.id;
    });

    afterEach(async () => {
        await sendRequestAndExpectValidResponse<T22DeleteDeviceRequestResponse>({
            query: deleteDeviceRequestMutation,
            input: { id: createdDeviceId },
            resolver: 'T22DeleteDeviceRequest',
            user: testUser,
        });
    });

    it('should approve a new device for user other than the creator of the device but should reject the second approval', async () => {
        const userPointsBeforeApproval = await getUserPoints(testUser);
        const anotherUserPointsBeforeApproval = await getUserPoints(anotherTestUser);
        const thirdUserPointsBeforeApproval = await getUserPoints(thirdTestUser);

        const approveDeviceResponse = await sendRequestAndExpectValidResponse<T22ApproveDeviceRequestResponse>({
            query: approveDeviceRequestMutation,
            input: { id: createdDeviceId },
            resolver: 'T22ApproveDeviceRequest',
            user: anotherTestUser,
        });

        expect(approveDeviceResponse.id).toEqual(createdDeviceId);

        await sendRequestAndExpectError(
            {
                query: approveDeviceRequestMutation,
                input: { id: createdDeviceId },
                user: anotherTestUser,
            },
            {
                path: ['T22ApproveDeviceRequest'],
                data: null,
                errorType: 'TransactionCanceledException',
                errorInfo: null,
                locations: [{ line: 2, column: 5, sourceName: null }],
                message:
                    'Transaction cancelled, please refer cancellation reasons for specific reasons [None, ConditionalCheckFailed]',
            },
        );

        await waitSeconds(5);

        await testDeviceApprovals(createdDeviceId, 1);

        await testUserPointsIncrease(testUser, userPointsBeforeApproval, 0);
        await testUserPointsIncrease(anotherTestUser, anotherUserPointsBeforeApproval, 10);
        await testUserPointsIncrease(thirdTestUser, thirdUserPointsBeforeApproval, 0);

        const secondApproveDeviceResponse = await sendRequestAndExpectValidResponse<T22ApproveDeviceRequestResponse>({
            query: approveDeviceRequestMutation,
            input: { id: createdDeviceId },
            resolver: 'T22ApproveDeviceRequest',
            user: thirdTestUser,
        });

        expect(secondApproveDeviceResponse.id).toEqual(createdDeviceId);

        await waitSeconds(5);

        await testDeviceApprovals(createdDeviceId, 2);

        await testUserPointsIncrease(testUser, userPointsBeforeApproval, 5);
        await testUserPointsIncrease(anotherTestUser, anotherUserPointsBeforeApproval, 10);
        await testUserPointsIncrease(thirdTestUser, thirdUserPointsBeforeApproval, 10);
    });

    it('should reject approval by same user as the creator of the device', async () => {
        const userPointsBeforeApproval = await getUserPoints(testUser);

        await sendRequestAndExpectError(
            {
                query: approveDeviceRequestMutation,
                input: { id: createdDeviceId },
                user: testUser,
            },
            {
                path: ['T22ApproveDeviceRequest'],
                data: null,
                errorType: 'TransactionCanceledException',
                errorInfo: null,
                locations: [{ line: 2, column: 5, sourceName: null }],
                message:
                    'Transaction cancelled, please refer cancellation reasons for specific reasons [ConditionalCheckFailed, None]',
            },
        );

        await waitSeconds(5);

        await testUserPointsIncrease(testUser, userPointsBeforeApproval, 0);
    });

    it('should reject a request from unauthorised user', async () => {
        await sendRequestAndExpectError(
            {
                query: approveDeviceRequestMutation,
                input: { id: 'wont be approved' },
                user: null,
            },
            {
                path: ['T22ApproveDeviceRequest'],
                data: null,
                errorType: 'Unauthorized',
                errorInfo: null,
                locations: [{ line: 2, column: 5, sourceName: null }],
                message: 'Not Authorized to access T22ApproveDeviceRequest on type Mutation',
            },
        );
    });
});
