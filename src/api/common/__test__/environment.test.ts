describe('environment variable tests', () => {
    it('should be defined', () => {
        expect(process.env.AWS_REGION).toBeDefined();
        expect(process.env.USER_POOL_ID).toBeDefined();
        expect(process.env.COGNITO_CLIENT_ID).toBeDefined();
        expect(process.env.APPSYNC_ENDPOINT).toBeDefined();
        expect(process.env.COGNITO_IDENTITY_POOL_ID).toBeDefined();
    });
});
