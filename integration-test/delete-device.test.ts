import { T22DeleteDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { T22CreateDeviceRequestResponse } from '@mancho-school-t22/graphql-types';
import { createDeviceRequestMutation, deleteDeviceRequestMutation } from './query';
import { anotherTestUser, testUser } from './cognito-helpers';
import { sendRequestAndExpectError, sendRequestAndExpectValidResponse } from './test-helpers';

describe('delete device - integration', () => {
    it('should delete a device', async () => {
        const createDeviceResponse = await sendRequestAndExpectValidResponse<T22CreateDeviceRequestResponse>({
            query: createDeviceRequestMutation,
            input: { location: { lat: 12.65432, lon: 8.860304 } },
            resolver: 'T22CreateDeviceRequest',
            user: testUser,
        });

        const idToDelete = createDeviceResponse.id;

        await sendRequestAndExpectError(
            {
                query: deleteDeviceRequestMutation,
                input: { id: idToDelete },
                user: anotherTestUser,
            },
            {
                path: ['T22DeleteDeviceRequest'],
                data: null,
                errorType: 'TransactionCanceledException',
                errorInfo: null,
                locations: [
                    {
                        column: 5,
                        line: 2,
                        sourceName: null,
                    },
                ],
                message:
                    'Transaction cancelled, please refer cancellation reasons for specific reasons [ConditionalCheckFailed, None]',
            },
        );

        const deletedDevice = await sendRequestAndExpectValidResponse<T22DeleteDeviceRequestResponse>({
            query: deleteDeviceRequestMutation,
            input: { id: idToDelete },
            resolver: 'T22DeleteDeviceRequest',
            user: testUser,
        });

        expect(deletedDevice.id).toEqual(idToDelete);
        console.log(idToDelete);

        await sendRequestAndExpectError(
            {
                query: deleteDeviceRequestMutation,
                input: { id: idToDelete },
                user: testUser,
            },
            {
                path: ['T22DeleteDeviceRequest'],
                data: null,
                errorType: 'TransactionCanceledException',
                errorInfo: null,
                locations: [{ line: 2, column: 5, sourceName: null }],
                message:
                    'Transaction cancelled, please refer cancellation reasons for specific reasons [None, ConditionalCheckFailed]',
            },
        );
    });

    it('should reject a request from unauthorised user', async () => {
        await sendRequestAndExpectError(
            {
                query: deleteDeviceRequestMutation,
                input: { id: 'this should not be authorised' },
                user: null,
            },
            {
                path: ['T22DeleteDeviceRequest'],
                data: null,
                errorType: 'Unauthorized',
                errorInfo: null,
                locations: [{ line: 2, column: 5, sourceName: null }],
                message: 'Not Authorized to access T22DeleteDeviceRequest on type Mutation',
            },
        );
    });
});
