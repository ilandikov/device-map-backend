import { T22Device } from '@mancho-school-t22/graphql-types';
import { PutItemInput } from 'aws-sdk/clients/dynamodb';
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

        const expectedDevice: T22Device = {
            id: testUUID,
            location: {
                lat: 1.864,
                lon: 9.731,
            },
        };
        expect(returnedDevice).toEqual(expectedDevice);

        const expectedInput: PutItemInput = {
            TableName: 'betaT22FinikMapsDevicesTableName',
            // @ts-expect-error
            Item: expectedDevice,
        };
        expect(putInDBMock).toHaveBeenCalledTimes(1);
        expect(putInDBMock).toHaveBeenCalledWith(expectedInput);
    });
});
