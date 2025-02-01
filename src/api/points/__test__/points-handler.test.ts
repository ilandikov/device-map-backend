import { pointsHandler } from '../points-handler';

describe('points handler tests', () => {
    it('should handle event without records', async () => {
        const eventWithoutRecords = {
            Records: [],
        };

        expect(await pointsHandler(eventWithoutRecords)).toEqual(null);
    });
});
