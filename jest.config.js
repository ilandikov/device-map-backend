// Need to set the environment variables required by the Lambda functions
process.env.AWS_REGION = 'us-west-2';
process.env.DEVICES_TABLE_NAME = 'Devices';
process.env.STAGE = 'beta';
process.env.TEST_PHONES = '+996999222333';
process.env.USER_POOL_ID = 'us-west-2_fPaf6PYpK';
process.env.USERS_TABLE_NAME = 'Users';

module.exports = {
    reporters: [
        'default',
        [
            'jest-junit',
            {
                outputDirectory: 'coverage',
                outputName: 'jest-report.xml',
            },
        ],
    ],
    testMatch: ['**/*.test.ts'],
    transform: {
        '^.+\\.ts$': 'ts-jest',
    },
};
