module.exports = {
    ...require('./jest.config'),
    testMatch: ['<rootDir>/integration-test/**/*.test.ts'],
    // maxWorkers: 1,
    testTimeout: 120000,
};
