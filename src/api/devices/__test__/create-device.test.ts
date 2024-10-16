import AWSMock from 'aws-sdk-mock';
import { CreateDeviceInput } from '../devices-types';
import createDevice from '../create-device';

describe('createDevice tests', () => {
    beforeAll(() => {
        AWSMock.mock('DynamoDB.DocumentClient', 'put', (_params, callback) => {
            callback(null, { message: 'Success' });
        });
    });

    afterAll(() => {
        AWSMock.restore('DynamoDB.DocumentClient');
    });

    it.failing('should throw error and report called object', async () => {
        const createDeviceInput: CreateDeviceInput = { createDevice: true };

        const result = await createDevice(createDeviceInput);

        expect(result).toEqual({ message: 'Success' });
    });
});
