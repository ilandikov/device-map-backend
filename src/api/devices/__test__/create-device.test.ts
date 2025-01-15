import createDevice, { getCreatorID } from '../create-device';
import { rejectingClient, resolvingClient } from '../__mocks__/dynamo-db';

jest.mock('uuid', () => ({
    v4: () => 'mocked id from uuid.v4()',
}));

jest.useFakeTimers().setSystemTime(new Date(1577836800000));

describe('create device tests', () => {
    it('should return the created device', async () => {
        const deviceInput = {
            location: { lat: 1.864, lon: 9.731 },
        };

        const returnedDevice = await createDevice(resolvingClient, deviceInput);

        expect(returnedDevice).toEqual({
            device: {
                id: 'mocked id from uuid.v4()',
                location: {
                    lat: 1.864,
                    lon: 9.731,
                },
                createdDate: 1577836800000,
                creatorID: 'user id from the event',
            },
        });
    });

    it('should throw error', async () => {
        const deviceInput = {
            location: { lat: 0, lon: 0 },
        };

        const createDeviceCall = async () => await createDevice(rejectingClient, deviceInput);

        await expect(createDeviceCall).rejects.toThrow('Could not write in DB');
    });
});

describe('getUserId() tests', () => {
    const testIdentity = {
        accountId: '996818757183',
        cognitoIdentityAuthProvider:
            '"cognito-idp.us-west-2.amazonaws.com/us-west-2_Vks7GkhlO","cognito-idp.us-west-2.amazonaws.com/us-west-2_Vks7GkhlO:CognitoSignIn:d63b43e5-b1d7-4574-b612-bb692135b820"',
        cognitoIdentityAuthType: 'authenticated',
        cognitoIdentityId: 'us-west-2:e8170726-3f84-c570-4235-d02d20e7a270',
        cognitoIdentityPoolId: 'us-west-2:bef27d80-b3fd-4bb5-b586-97238d37f96e',
        sourceIp: ['77.95.57.79'],
        userArn: 'arn:aws:sts::996818757183:assumed-role/betaUser/CognitoIdentityCredentials',
        username: 'AROA6QFYHEY74OZKSOP5O:CognitoIdentityCredentials',
    };

    it.failing('should throw error when the subscription is undefined', () => {
        expect(() => getCreatorID()).toThrow();
    });

    it('should provide user id from the event', () => {
        const userID = getCreatorID(testIdentity);
        expect(userID).toEqual('user id from the event');
    });
});
