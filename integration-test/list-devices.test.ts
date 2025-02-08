import { T22ListDevicesResponse } from '@mancho-school-t22/graphql-types';
import { testUser } from './cognito-helpers';
import { listDevicesQuery } from './query';
import { sendRequestAndExpectValidResponse } from './test-helpers';

describe('list devices - integration', () => {
    it('should answer to a list devices query from a user', async () => {
        const response = await sendRequestAndExpectValidResponse<T22ListDevicesResponse>({
            query: listDevicesQuery,
            input: {},
            resolver: 'T22ListDevices',
            user: testUser,
        });

        expect(response.devices).toBeTruthy();
        expect(response.devices.length).toBeGreaterThan(0);
        expect(response.devices.length).toEqual(response.count);
    });

    it('should answer to a list devices query from an anonymous', async () => {
        const response = await sendRequestAndExpectValidResponse<T22ListDevicesResponse>({
            query: listDevicesQuery,
            input: {},
            resolver: 'T22ListDevices',
            user: testUser,
        });

        expect(response.devices).toBeTruthy();
        expect(response.devices.length).toBeGreaterThan(0);
        expect(response.devices.length).toEqual(response.count);
    });
});
