import { handler } from '../devices-handler';
import { AppSyncEvent } from '../../common/appsync-event-types';
import { DeleteDeviceInput } from '../devices-types';
import * as createDevice from '../create-device';
import * as deleteDevice from '../delete-device';
import { DevicesGQL } from '../../../../integration-test/create-device.test';

const mockCreateDevice = jest.spyOn(createDevice, 'default').mockImplementation();
const mockDeleteDevice = jest.spyOn(deleteDevice, 'default').mockImplementation();

describe('createDevice tests', () => {
    it('should throw error for an unsupported field name', async () => {
        const event: AppSyncEvent = {
            arguments: {},
            info: {
                fieldName: 'notExistingFieldName',
            },
        };

        // @ts-ignore
        await expect(() => handler(event)).rejects.toThrow('Unsupported action.');
    });

    it('should call createDevice() with parameter from event', async () => {
        const createDeviceInput: DevicesGQL.CreateDeviceInput = {
            deviceType: 'Terminal',
            location: {
                lat: 1,
                lon: 2,
            },
            userLocation: {
                lat: 3,
                lon: 4,
            },
        };
        const event: AppSyncEvent = {
            arguments: {
                input: createDeviceInput,
            },
            info: {
                fieldName: 'createDevice',
            },
        };

        // @ts-ignore
        await handler(event);

        expect(mockCreateDevice).toHaveBeenCalledTimes(1);
        expect(mockCreateDevice).toHaveBeenCalledWith({
            deviceType: 'Terminal',
            location: {
                lat: 1,
                lon: 2,
            },
            userLocation: {
                lat: 3,
                lon: 4,
            },
        });
    });

    it('should call createDevice() with parameter from event', async () => {
        const deleteDeviceInput: DeleteDeviceInput = { delete: true };
        const event: AppSyncEvent = {
            arguments: {
                input: deleteDeviceInput,
            },
            info: {
                fieldName: 'deleteDevice',
            },
        };

        // @ts-ignore
        await handler(event);

        expect(mockDeleteDevice).toHaveBeenCalledTimes(1);
        expect(mockDeleteDevice).toHaveBeenCalledWith(deleteDeviceInput);
    });
});
