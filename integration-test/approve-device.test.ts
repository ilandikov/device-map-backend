import { approveDeviceMutation, createDeviceMutation, deleteDeviceMutation, getUserQuery } from './query';
import { sendAppSyncRequest } from './app-sync-helpers';
import { User, anotherTestUser, testUser } from './cognito-helpers';

async function getUserPoints(user: User) {
    const testUserData = await sendAppSyncRequest({
        query: getUserQuery,
        input: {},
        user: user,
    });

    return testUserData.data.T22GetUser.points;
}

async function waitSeconds(seconds: number) {
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

describe('approve device - integration', () => {
    let createdDeviceId = '';

    beforeEach(async () => {
        const createDeviceResponse = await sendAppSyncRequest({
            query: createDeviceMutation,
            input: { location: { lat: 12.65432, lon: 8.860304 } },
            user: testUser,
        });

        expect(createDeviceResponse.data.T22CreateDevice.device.id).toBeTruthy();
        createdDeviceId = createDeviceResponse.data.T22CreateDevice.device.id;
    });

    afterEach(async () => {
        const deleteDeviceResponse = await sendAppSyncRequest({
            query: deleteDeviceMutation,
            input: { id: createdDeviceId },
            user: testUser,
        });

        expect(deleteDeviceResponse.data.T22DeleteDevice).toBeTruthy();
        expect(deleteDeviceResponse.data.T22DeleteDevice.id).toEqual(createdDeviceId);
    });

    it('should approve a new device for user other than the creator of the device but should reject the second approval', async () => {
        const testStartTime = Date.now();

        const userPointsBeforeApproval = await getUserPoints(testUser);
        const anotherUserPointsBeforeApproval = await getUserPoints(anotherTestUser);

        const approveDeviceResponse = await sendAppSyncRequest({
            query: approveDeviceMutation,
            input: { id: createdDeviceId },
            user: anotherTestUser,
        });

        expect(approveDeviceResponse.data.T22ApproveDevice.id).toEqual(createdDeviceId);
        expect(approveDeviceResponse.data.T22ApproveDevice.lastUpdate).toBeGreaterThan(testStartTime);

        const secondApproveDeviceResponse = await sendAppSyncRequest({
            query: approveDeviceMutation,
            input: { id: createdDeviceId },
            user: anotherTestUser,
        });

        expect(secondApproveDeviceResponse).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22ApproveDevice'],
                    data: null,
                    errorType: 'TransactionCanceledException',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message:
                        'Transaction cancelled, please refer cancellation reasons for specific reasons [None, ConditionalCheckFailed, None]',
                },
            ],
        });

        await waitSeconds(5);

        const userPointsAfterApproval = await getUserPoints(testUser);
        expect(userPointsBeforeApproval).toEqual(userPointsAfterApproval);

        const anotherUserPointsAfterApproval = await getUserPoints(anotherTestUser);
        expect(anotherUserPointsAfterApproval).toEqual(anotherUserPointsBeforeApproval + 10);
    });

    it('should reject approval by same user as the creator of the device', async () => {
        const userPointsBeforeApproval = await getUserPoints(testUser);

        const approveDeviceResponse = await sendAppSyncRequest({
            query: approveDeviceMutation,
            input: { id: createdDeviceId },
            user: testUser,
        });

        expect(approveDeviceResponse).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22ApproveDevice'],
                    data: null,
                    errorType: 'TransactionCanceledException',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message:
                        'Transaction cancelled, please refer cancellation reasons for specific reasons [ConditionalCheckFailed, None, None]',
                },
            ],
        });

        await waitSeconds(5);

        const userPointsAfterApproval = await getUserPoints(testUser);
        expect(userPointsBeforeApproval).toEqual(userPointsAfterApproval);
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequest({
            query: approveDeviceMutation,
            input: { id: 'wont be approved' },
            user: null,
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: ['T22ApproveDevice'],
                    data: null,
                    errorType: 'Unauthorized',
                    errorInfo: null,
                    locations: [{ line: 2, column: 5, sourceName: null }],
                    message: 'Not Authorized to access T22ApproveDevice on type Mutation',
                },
            ],
        });
    });
});
