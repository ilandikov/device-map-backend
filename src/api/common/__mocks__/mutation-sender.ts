import { MutationSender } from '../../points/points-handler';

export const resolvingMutationSender: jest.Mocked<MutationSender> = jest.fn(() => Promise.resolve());
