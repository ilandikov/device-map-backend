import { getUser } from '../get-user';

describe('getUser tests', () => {
    it('should return something', async () => {
        const result = await getUser();

        expect(result).toEqual({});
    });
});
