describe('environment variable tests', () => {
    it('should match the environment', () => {
        expect(process.env).toMatchSnapshot();
    });
});
