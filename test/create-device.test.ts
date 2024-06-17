const endpoint = 'https://dqelwp6fsbhxhip2nizdaiy4ne.appsync-api.us-west-2.amazonaws.com/graphql';

describe('create device integration test', () => {
    it('should reject GraphQL query without authentication', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: helloWorldQuery }),
        });

        const data = await response.json();

        expect(data).toEqual({
            errors: [{ errorType: 'UnauthorizedException', message: 'Valid authorization header not provided.' }],
        });
    });
});
