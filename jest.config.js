// Need to set the environment variables required by the Lambda functions
process.env.AWS_REGION = 'us-west-2';
process.env.DEVICES_TABLE_NAME = 'betaT22FinikMapsDevicesTableName';
process.env.STAGE = 'beta';
process.env.TEST_PHONES = '+996999222333';
process.env.USER_POOL_ID = 'us-west-2_Vks7GkhlO';
process.env.USERS_TABLE_NAME = 'Users';
process.env.COGNITO_CLIENT_ID = '7nm1627efll9vkbn9dnqhimp4g';
process.env.APPSYNC_ENDPOINT = 'https://pbnielyuqffgfdujfk3233kyjq.appsync-api.us-west-2.amazonaws.com/graphql';
process.env.APPSYNC_WEBSOCKET = 'wss://pbnielyuqffgfdujfk3233kyjq.appsync-realtime-api.us-west-2.amazonaws.com/graphql';
process.env.COGNITO_IDENTITY_POOL_ID = 'us-west-2:bef27d80-b3fd-4bb5-b586-97238d37f96e';
process.env.X_API_KEY = 'da2-wp6rpppku5djvbs42rdd6rww6a';

module.exports = {
    verbose: true,
    preset: 'ts-jest',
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
    testMatch: ['<rootDir>/src/**/*.test.ts'],
    transform: {
        '^.+\\.ts$': 'ts-jest',
    },
    moduleFileExtensions: ['ts', 'js'],
};
