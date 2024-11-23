module.exports = {
    ...require('./jest.config'),
    testMatch: ['<rootDir>/integration-test/**/*.test.ts'],
    runInBand: true,
    testTimeout: 60000,
};
