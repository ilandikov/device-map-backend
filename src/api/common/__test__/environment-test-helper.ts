export function environmentVariablesTestHelper(
    environmentVariables: { [key: string]: any },
    requireCallback: CallableFunction,
) {
    beforeEach(() => {
        jest.resetModules();
    });

    for (const environmentVariable in environmentVariables) {
        it(`should throw an error if ${environmentVariable} environment variable is missing`, async () => {
            process.env = {
                ...environmentVariables,
                [environmentVariable]: undefined,
            };

            expect.assertions(1);

            try {
                await requireCallback();
            } catch (err: any) {
                expect(err.message).toEqual(`${environmentVariable} environment variable must be provided.`);
            }
        });
    }

    it('should not fail when all enviromants are presented', async () => {
        process.env = { ...environmentVariables };

        expect.assertions(0);

        await requireCallback();
    });
}
