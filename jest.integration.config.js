module.exports = {
    ...require('./jest.config'),
    testMatch: ['<rootDir>/integration-test/**/*.test.ts'],
    testTimeout: 30000,
};
