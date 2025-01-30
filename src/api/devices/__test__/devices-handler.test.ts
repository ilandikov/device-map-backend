import {
    MutationT22ApproveDeviceArgs,
    MutationT22CreateDeviceArgs,
    MutationT22DeleteDeviceArgs,
    T22ApproveDeviceInput,
    T22CreateDeviceInput,
    T22DeleteDeviceInput,
} from '@mancho-school-t22/graphql-types';
import { buildDevicesHandler, handler } from '../devices-handler';
import { AppSyncEvent } from '../../common/appsync-event-types';
import * as createDevice from '../create-device';
import * as approveDevice from '../approve-device';
import * as deleteDevice from '../delete-device';
import { dynamoDb } from '../../clients/dynamo-db';
import { testIdentity } from './testHelpers';

const spyCreateDevice = jest.spyOn(createDevice, 'default').mockImplementation();
const spyApproveDevice = jest.spyOn(approveDevice, 'default').mockImplementation();
const spyDeleteDevice = jest.spyOn(deleteDevice, 'default').mockImplementation();

function testCallingOnceWithParameters(spy: jest.SpyInstance, parameters: any[]) {
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(...parameters);
}

const mockDeviceResolvers = {
    T22ListDevices: jest.fn(),
    T22CreateDevice: jest.fn(),
    T22DeleteDevice: jest.fn(),
    T22ApproveDevice: jest.fn(),
};

const mockDevicesHandler = buildDevicesHandler(mockDeviceResolvers);

describe('devices handler tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should throw error for an unsupported field name', async () => {
        const event: AppSyncEvent = {
            arguments: {},
            info: {
                fieldName: 'notExistingFieldName',
            },
        };

        await expect(mockDevicesHandler(event)).rejects.toThrow('Unsupported action.');
    });

    it('should call listDevices()', async () => {
        const event: AppSyncEvent = {
            arguments: {
                input: 'fakeInput',
            },
            info: {
                fieldName: 'T22ListDevices',
            },
            identity: 'fakeIdentity' as any,
        };

        await mockDevicesHandler(event);

        expect(mockDeviceResolvers.T22ListDevices).toHaveBeenCalledTimes(1);
        expect(mockDeviceResolvers.T22ListDevices).toHaveBeenCalledWith(dynamoDb, 'fakeInput', 'fakeIdentity');
    });

    it('should call createDevice() with parameter from event', async () => {
        const event: AppSyncEvent<MutationT22CreateDeviceArgs> = {
            arguments: { input: { location: { lat: 1, lon: 2 } } },
            info: {
                fieldName: 'T22CreateDevice',
            },
            identity: testIdentity,
        };

        // @ts-ignore
        await handler(event);

        const expectedCreateDeviceInput: T22CreateDeviceInput = { location: { lat: 1, lon: 2 } };
        testCallingOnceWithParameters(spyCreateDevice, [dynamoDb, expectedCreateDeviceInput, testIdentity]);
    });

    it('should call approveDevice() with parameter from event', async () => {
        const event: AppSyncEvent<MutationT22ApproveDeviceArgs> = {
            arguments: {
                input: { id: 'approveMe' },
            },
            info: {
                fieldName: 'T22ApproveDevice',
            },
            identity: testIdentity,
        };

        // @ts-ignore
        await handler(event);

        const expectedApproveDeviceInput: T22ApproveDeviceInput = { id: 'approveMe' };
        testCallingOnceWithParameters(spyApproveDevice, [dynamoDb, expectedApproveDeviceInput, testIdentity]);
    });

    it('should call deleteDevice() with parameter from event', async () => {
        const event: AppSyncEvent<MutationT22DeleteDeviceArgs> = {
            arguments: {
                input: { id: 'deleteMe' },
            },
            info: {
                fieldName: 'T22DeleteDevice',
            },
        };

        // @ts-ignore
        await handler(event);

        const expectedDeleteDeviceInput: T22DeleteDeviceInput = { id: 'deleteMe' };
        testCallingOnceWithParameters(spyDeleteDevice, [dynamoDb, expectedDeleteDeviceInput]);
    });
});
