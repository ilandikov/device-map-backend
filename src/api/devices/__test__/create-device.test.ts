import { T22CreateDeviceResponse } from '@mancho-school-t22/graphql-types';
import { rejectingDevicesClient, resolvingDevicesClient } from '../__mocks__/mock-devices-client';
import { getUserID } from '../../common/appsync-event-types';
import { createDevice } from '../create-device';
import { rejectingEventsClient, resolvingEventsClient } from '../__mocks__/mock-events-client';
import { testIdentity } from './testHelpers';

jest.mock('uuid', () => ({
    v4: () => 'mocked id from uuid.v4()',
}));

describe('create device tests', () => {
    beforeAll(() => {
        jest.useFakeTimers().setSystemTime(new Date(1577836800000));
    });

    afterAll(() => {
        jest.useRealTimers();
    });

    it('should return the created device', async () => {
        const deviceInput = {
            location: { lat: 1.864, lon: 9.731 },
        };

        const returnedDevice = await createDevice(
            resolvingDevicesClient,
            resolvingEventsClient,
            deviceInput,
            testIdentity,
        );

        const expectedDevice = {
            id: 'mocked id from uuid.v4()',
            location: {
                lat: 1.864,
                lon: 9.731,
            },
            createdDate: 1577836800000,
            creatorID: 'd63b43e5-b1d7-4574-b612-bb692135b820',
            lastUpdate: 1577836800000,
            approvals: 0,
        };

        expect(returnedDevice).toEqual<T22CreateDeviceResponse>({ device: expectedDevice });

        expect(resolvingEventsClient.createDeviceEvent).toHaveBeenCalledTimes(1);
        expect(resolvingEventsClient.createDeviceEvent).toHaveBeenNthCalledWith(1, expectedDevice);
    });

    it('should throw error', async () => {
        const deviceInput = {
            location: { lat: 0, lon: 0 },
        };

        const createDeviceCall = async () =>
            await createDevice(rejectingDevicesClient, rejectingEventsClient, deviceInput, testIdentity);

        await expect(createDeviceCall).rejects.toThrow('Could not create CREATE DEVICE event');
    });
});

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
