import { MutationSender } from '../build-sqs-consumer';

export const resolvingMutationSender: jest.Mocked<MutationSender> = jest.fn(() => Promise.resolve());
