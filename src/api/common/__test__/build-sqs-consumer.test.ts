import { buildSQSConsumer } from '../../points/points-handler';

const mockDependency = jest.fn();

describe('build sqs consumer tests', () => {
    it('should handle event without records and not call dependencies', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            mockDependency,
            mockDependency,
            mockDependency,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
        expect(mockDependency).toHaveBeenCalledTimes(0);
    });
});
