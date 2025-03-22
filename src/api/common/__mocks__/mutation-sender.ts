import { MutationSender } from '../build-sqs-consumer';

export const resolvingMutationSender: jest.Mocked<MutationSender> = jest.fn(() => Promise.resolve());

export function testSentMutation(mutation: { query: string; input: any }) {
    expect(resolvingMutationSender).toHaveBeenCalledTimes(1);
    expect(resolvingMutationSender).toHaveBeenNthCalledWith(1, mutation.query, mutation.input);
}
