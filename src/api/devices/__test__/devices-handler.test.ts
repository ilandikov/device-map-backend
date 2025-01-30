import {
    MutationT22ApproveDeviceArgs,
    MutationT22CreateDeviceArgs,
    MutationT22DeleteDeviceArgs,
} from '@mancho-school-t22/graphql-types';
import { AppSyncEvent } from '../../common/appsync-event-types';
import { dynamoDb } from '../../clients/dynamo-db';
import { Resolver, ResolverMap, buildHandler } from '../../common/build-handler';
import { testIdentity } from './testHelpers';

describe('devices handler tests', () => {
    interface MockResolvers extends ResolverMap {
        existingFieldName: Resolver<{ input: string }, { output: string }>;
    }

    const mockResolvers: MockResolvers = {
        existingFieldName: jest.fn(),
    };

    const mockDeviceResolvers = {
        T22ListDevices: jest.fn(),
        T22CreateDevice: jest.fn(),
        T22DeleteDevice: jest.fn(),
        T22ApproveDevice: jest.fn(),
    };

    const mockDevicesHandler = buildHandler(mockDeviceResolvers);
    const handlerWithMockResolvers = buildHandler(mockResolvers);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should throw error for an non existing field name', async () => {
        const event: AppSyncEvent = {
            arguments: {},
            info: {
                fieldName: 'notExistingFieldName',
            },
        };

        await expect(handlerWithMockResolvers(event)).rejects.toThrow('Unsupported action.');
    });

    it('should call an existing resolver', async () => {
        const event: AppSyncEvent = {
            arguments: {
                input: { a: 'b' },
            },
            info: {
                fieldName: 'existingFieldName',
            },
            identity: testIdentity,
        };

        await handlerWithMockResolvers(event);

        expect(mockResolvers.existingFieldName).toHaveBeenCalledTimes(1);
        expect(mockResolvers.existingFieldName).toHaveBeenCalledWith(dynamoDb, { a: 'b' }, testIdentity);
    });

    it('should call createDevice() with parameter from event', async () => {
        const event: AppSyncEvent<MutationT22CreateDeviceArgs> = {
            arguments: { input: { location: { lat: 1, lon: 2 } } },
            info: {
                fieldName: 'T22CreateDevice',
            },
            identity: testIdentity,
        };

        await mockDevicesHandler(event);

        expect(mockDeviceResolvers.T22CreateDevice).toHaveBeenCalledTimes(1);
        expect(mockDeviceResolvers.T22CreateDevice).toHaveBeenCalledWith(
            dynamoDb,
            { location: { lat: 1, lon: 2 } },
            testIdentity,
        );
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

        await mockDevicesHandler(event);

        expect(mockDeviceResolvers.T22ApproveDevice).toHaveBeenCalledTimes(1);
        expect(mockDeviceResolvers.T22ApproveDevice).toHaveBeenCalledWith(dynamoDb, { id: 'approveMe' }, testIdentity);
    });

    it('should call deleteDevice() with parameter from event', async () => {
        const event: AppSyncEvent<MutationT22DeleteDeviceArgs> = {
            arguments: {
                input: { id: 'deleteMe' },
            },
            info: {
                fieldName: 'T22DeleteDevice',
            },
            identity: testIdentity,
        };

        await mockDevicesHandler(event);

        expect(mockDeviceResolvers.T22DeleteDevice).toHaveBeenCalledTimes(1);
        expect(mockDeviceResolvers.T22DeleteDevice).toHaveBeenCalledWith(dynamoDb, { id: 'deleteMe' }, testIdentity);
    });
});
