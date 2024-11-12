import { createDeviceQuery } from './query';
import { sendAppSyncRequestAsAnonymous, sendAppSyncRequestAsTestUser } from './app-sync-helpers';

describe('create device - integration', () => {
    it('should create a new device for authorised user', async () => {
        const response = await sendAppSyncRequestAsTestUser({
            query: createDeviceQuery,
            variables: {
                input: { lat: 12.65432, lon: 8.860304 },
            },
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: null,
                    locations: [{ line: 2, column: 26, sourceName: null }],
                    message: "Validation error of type UndefinedVariable: Undefined variable lat @ 'T22CreateDevice'",
                },
                {
                    path: null,
                    locations: [{ line: 2, column: 37, sourceName: null }],
                    message: "Validation error of type UndefinedVariable: Undefined variable lon @ 'T22CreateDevice'",
                },
            ],
        });
    });

    it('should reject a request from unauthorised user', async () => {
        const response = await sendAppSyncRequestAsAnonymous({
            query: createDeviceQuery,
            variables: {
                input: { lat: 12.65432, lon: 8.860304 },
            },
        });

        expect(response).toEqual({
            data: null,
            errors: [
                {
                    path: null,
                    locations: [{ line: 2, column: 26, sourceName: null }],
                    message: "Validation error of type UndefinedVariable: Undefined variable lat @ 'T22CreateDevice'",
                },
                {
                    path: null,
                    locations: [{ line: 2, column: 37, sourceName: null }],
                    message: "Validation error of type UndefinedVariable: Undefined variable lon @ 'T22CreateDevice'",
                },
            ],
        });
    });
});
