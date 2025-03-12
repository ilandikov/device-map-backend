describe('create-device', () => {
    beforeEach(() => {
        jest.resetModules();
    });

    it('should throw an error if DEVICES_TABLE_NAME environment variable is missing', () => {
        process.env = {};

        // expect.assertions(1);

        try {
            require('../create-device-request');
        } catch (err: any) {
            expect(err.message).toEqual('DEVICES_TABLE_NAME environment variable must be provided.');
        }
    });

    it('should succeed when all environment variables are present', () => {
        process.env = {
            DEVICES_TABLE_NAME: 'DEVICES_TABLE_NAME',
            STAGE: 'STAGE',
        };

        require('../create-device-request');
    });
});
