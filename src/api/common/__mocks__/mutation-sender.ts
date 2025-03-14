import { MutationSender } from '../../points/points-handler';

export const resolvingMutationSender: jest.Mocked<MutationSender> = jest.fn(() => Promise.resolve());

export const rejectingMutationSender: jest.Mocked<MutationSender> = jest.fn(() =>
    Promise.reject(new Error('Could not send mutation')),
);
