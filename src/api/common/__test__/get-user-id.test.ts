import { getUserID } from '../get-user-id';
import { testIdentity } from '../../devices/__test__/testHelpers';

describe('getUserId() tests', () => {
    it('should throw error when the subscription is undefined', () => {
        expect(() => getUserID()).toThrow(new Error('Error! Identity object is missing'));
    });

    it('should throw error for a non IAM identity', () => {
        const identityWithoutSub = { ...testIdentity } as any;
        delete identityWithoutSub['cognitoIdentityAuthProvider'];

        expect(() => getUserID(identityWithoutSub)).toThrow(
            new Error('Error! cognitoIdentityAuthProvider field is missing the sub field!'),
        );
    });

    it('should throw error when UUID is missing', () => {
        const authProviderWithoutUUID = { ...testIdentity, cognitoIdentityAuthProvider: 'no uuid here' } as any;

        expect(() => getUserID(authProviderWithoutUUID)).toThrow(
            new Error('Error! UUID not found in cognitoIdentityAuthProvider field!'),
        );
    });

    it('should provide user id from the event', () => {
        const userID = getUserID(testIdentity);
        expect(userID).toEqual('d63b43e5-b1d7-4574-b612-bb692135b820');
    });
});
