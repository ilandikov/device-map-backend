import AWSMock from 'aws-sdk-mock';
import createDevice from '../create-device';
import { DevicesGQL } from '../../../../graphql';

const testUUID = '097db828-1b33-4ba0-847e-547d53dadb58';

jest.mock('uuid', () => {
    return {
        v4: () => testUUID,
    };
});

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

        const result = await createDevice(createDeviceInput);

        expect(result).toEqual({
            message: 'put',
            params: {
                TableName: 'betaT22FinikMapsDevicesTableName',
                Item: {
                    id: testUUID,
                    deviceType: 'Terminal',
                    location: {
                        lat: 1,
                        lon: 2,
                    },
                    userLocation: {
                        lat: 3,
                        lon: 4,
                    },
                },
            },
        });
    });
});
