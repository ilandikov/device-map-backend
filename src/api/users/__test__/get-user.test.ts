import { getUser } from '../get-user';

describe('getUser tests', () => {
    it('should return something', async () => {
        const result = await getUser({
            getUser: () => Promise.resolve({} as any),
        });

        expect(result).toEqual({});
    });
});
