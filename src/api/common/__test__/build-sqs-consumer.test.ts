import { buildSQSConsumer } from '../../points/points-handler';

const mockProcessor = jest.fn();
const mockDataFetcher = jest.fn();
const mockMutationSender = jest.fn();

describe('build sqs consumer tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle event without records and not call dependencies', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            mockProcessor,
            mockDataFetcher,
            mockMutationSender,
        )({ Records: [] });

        expect(batchItemFailures).toEqual([]);
        expect(mockProcessor).toHaveBeenCalledTimes(0);
        expect(mockDataFetcher).toHaveBeenCalledTimes(0);
        expect(mockMutationSender).toHaveBeenCalledTimes(0);
    });

    it('should handle an event by passing event and mutation sender', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            mockProcessor,
            mockDataFetcher,
            mockMutationSender,
        )({
            // @ts-expect-error
            Records: ['I should be passed to the processor'],
        });

        expect(batchItemFailures).toEqual([]);
        expect(mockProcessor).toHaveBeenCalledTimes(1);
        expect(mockProcessor).toHaveBeenNthCalledWith(
            1,
            'I should be passed to the processor',
            [],
            mockDataFetcher,
            mockMutationSender,
        );
    });

    it('should handle three events in order', async () => {
        const { batchItemFailures } = await buildSQSConsumer(
            mockProcessor,
            mockDataFetcher,
            mockMutationSender,
        )({
            // @ts-expect-error
            Records: ['one', 'two', 'three'],
        });

        expect(batchItemFailures).toEqual([]);
        expect(mockProcessor).toHaveBeenCalledTimes(3);
        expect(mockProcessor).toHaveBeenNthCalledWith(1, 'one', [], mockDataFetcher, mockMutationSender);
        expect(mockProcessor).toHaveBeenNthCalledWith(2, 'two', [], mockDataFetcher, mockMutationSender);
        expect(mockProcessor).toHaveBeenNthCalledWith(3, 'three', [], mockDataFetcher, mockMutationSender);
    });

    // TODO there should be a test of returning the batch item failures, but the duty to fill it is on the processor, which is incorrect and has to be fixed
});
