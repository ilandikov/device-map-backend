import AWSMock from 'aws-sdk-mock';
import { CreateDeviceInput } from '../devices-types';
import createDevice from '../create-device';

describe('createDevice tests', () => {
    beforeAll(() => {
        AWSMock.mock('DynamoDB.DocumentClient', 'put', (params, callback) => {
            callback(null, { message: 'put', params });
        });
    });

    afterAll(() => {
        AWSMock.restore('DynamoDB.DocumentClient');
    });

    it('should call put with correct table name and item parameter', async () => {
        const createDeviceInput: CreateDeviceInput = { createDevice: true };

        const result = await createDevice(createDeviceInput);

        expect(result).toEqual({
            message: 'put',
            params: { TableName: 'betaT22FinikMapsDevicesTableName', Item: { createDevice: true } },
        });
    });
});
