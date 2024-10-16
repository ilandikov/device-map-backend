import { sendGraphQLRequestAsUser } from './cognito-helpers';
import { createDeviceQuery, testUser } from './query';

export namespace DevicesGQL {
    export interface Location {
        lat: number;
        lon: number;
    }

    export interface CreateDeviceInput {
        deviceType: 'Terminal';
        location: Location;
        userLocation: Location;
    }

    // @ts-ignore
    interface v20241016_1 {}
}

describe('create device - integration', () => {
    it('should answer to a create device query', async () => {
        const testTerminalData: DevicesGQL.CreateDeviceInput = {
            deviceType: 'Terminal',
            location: {
                lat: 0,
                lon: 0,
            },
            userLocation: {
                lat: 0,
                lon: 0,
            },
        };

        const response = await sendGraphQLRequestAsUser(
            {
                query: createDeviceQuery,
                variables: {
                    input: testTerminalData,
                },
            },
            testUser,
        );

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    data: null,
                    errorInfo: null,
                    errorType: 'Error',
                    locations: [
                        {
                            column: 9,
                            line: 2,
                            sourceName: null,
                        },
                    ],
                    message: `Not implemented. Received input: ${JSON.stringify(testTerminalData)}`,
                    path: ['createDevice'],
                },
            ],
        });
    });
});
