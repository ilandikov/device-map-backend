import AWSMock from 'aws-sdk-mock';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import createDevice from '../create-device';
import { DevicesGQL } from '../../../../graphql';

const testUUID = '097db828-1b33-4ba0-847e-547d53dadb58';

jest.mock('uuid', () => {
    return {
        v4: () => testUUID,
    };
});

describe('createDevice tests', () => {
    let lastStoredItem: DocumentClient.AttributeMap | null = null;
    beforeAll(() => {
        AWSMock.mock('DynamoDB.DocumentClient', 'put', (params: DocumentClient.PutItemInput, callback) => {
            lastStoredItem = params.Item;
            callback(null, { message: 'put', params });
        });

        AWSMock.mock('DynamoDB.DocumentClient', 'get', (params: DocumentClient.GetItemInput, callback) => {
            if (lastStoredItem === null) {
                callback(new Error('item was not stored'));
                return;
            }

            const output: DocumentClient.GetItemOutput = {
                Item: lastStoredItem,
            };
            callback(null, { message: 'get', params, output });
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
            message: 'get',
            params: {
                TableName: 'betaT22FinikMapsDevicesTableName',
                Key: {
                    id: testUUID,
                },
            },
            output: {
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
