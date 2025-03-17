import { resolvingMutationSender } from '../__mocks__/mutation-sender';

export function testSentMutation(mutation: { query: string; input: any }) {
    expect(resolvingMutationSender).toHaveBeenCalledTimes(1);
    expect(resolvingMutationSender).toHaveBeenNthCalledWith(1, mutation.query, mutation.input);
}
