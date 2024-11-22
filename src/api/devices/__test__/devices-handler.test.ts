import {
    MutationT22CreateDeviceArgs,
    MutationT22DeleteDeviceArgs,
    T22CreateDeviceInput,
    T22DeleteDeviceInput,
} from '@mancho-school-t22/graphql-types';
import { handler } from '../devices-handler';
import { AppSyncEvent } from '../../common/appsync-event-types';
import * as createDevice from '../create-device';
import * as deleteDevice from '../delete-device';
import { dynamoDb } from '../../clients/dynamo-db';

const mockCreateDevice = jest.spyOn(createDevice, 'default').mockImplementation();
const mockDeleteDevice = jest.spyOn(deleteDevice, 'default').mockImplementation();

function testMockCalledOnceWithParameters(expectedCreateDeviceInput: T22CreateDeviceInput) {
    expect(mockCreateDevice).toHaveBeenCalledTimes(1);
    expect(mockCreateDevice).toHaveBeenCalledWith(dynamoDb, expectedCreateDeviceInput);
}

describe('createDevice tests', () => {
    it('should throw error for an unsupported field name', async () => {
        const event: AppSyncEvent = {
            arguments: {},
            info: {
                fieldName: 'notExistingFieldName',
            },
        };

        // @ts-ignore
        await expect(handler(event)).rejects.toThrow('Unsupported action.');
    });

    it('should call createDevice() with parameter from event', async () => {
        const event: AppSyncEvent<MutationT22CreateDeviceArgs> = {
            arguments: { input: { location: { lat: 1, lon: 2 } } },
            info: {
                fieldName: 'T22CreateDevice',
            },
        };

        // @ts-ignore
        await handler(event);

        const expectedCreateDeviceInput: T22CreateDeviceInput = { location: { lat: 1, lon: 2 } };

        testMockCalledOnceWithParameters(expectedCreateDeviceInput);
    });

    it('should call deleteDevice() with parameter from event', async () => {
        const event: AppSyncEvent<MutationT22DeleteDeviceArgs> = {
            arguments: {
                input: { id: 'deleteMe' },
            },
            info: {
                fieldName: 'deleteDevice',
            },
        };

        // @ts-ignore
        await handler(event);

        expect(mockDeleteDevice).toHaveBeenCalledTimes(1);

        const expectedDeleteDeviceInput: T22DeleteDeviceInput = { id: 'deleteMe' };
        expect(mockDeleteDevice).toHaveBeenCalledWith(dynamoDb, expectedDeleteDeviceInput);
    });
});
