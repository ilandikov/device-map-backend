import { getAddress } from '../get-address';

describe('get address resolver tests', () => {
    it('should provide an address', async () => {
        const result = await getAddress(() => Promise.resolve({ line1: 'line1', line2: 'line2' }));

        expect(result).toEqual({ line1: 'line1', line2: 'line2' });
    });
});
