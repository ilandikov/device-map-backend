import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import createDevice, { PutInDB } from '../create-device';

const testUUID = '097db828-1b33-4ba0-847e-547d53dadb58';

jest.mock('uuid', () => {
    return {
        v4: () => testUUID,
    };
});

describe('create device tests', () => {
    it('should return the created device', async () => {
        const putInDBMock = jest.fn();
        const putInDBMockClient: PutInDB = (putItemInput) => putInDBMock(putItemInput);
        const returnedDevice = await createDevice(
            {
                lat: 1.864,
                lon: 9.731,
            },
            putInDBMockClient,
        );

        expect(returnedDevice).toEqual({
            id: testUUID,
            location: {
                lat: 1.864,
                lon: 9.731,
            },
        });

        const expectedInput: DocumentClient.PutItemInput = {
            TableName: 'betaT22FinikMapsDevicesTableName',
            Item: {
                id: testUUID,
                location: {
                    lat: 1.864,
                    lon: 9.731,
                },
            },
        };
        expect(putInDBMock).toHaveBeenCalledTimes(1);
        expect(putInDBMock).toHaveBeenCalledWith(expectedInput);
    });
});
