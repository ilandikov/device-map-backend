import { DataFetcher } from '../../points/points-handler';

export const resolvingFetch: jest.Mocked<DataFetcher> = jest.fn(() => Promise.resolve({} as any));

export const rejectingFetch: jest.Mocked<DataFetcher> = jest.fn(() =>
    Promise.reject(new Error('Could not send request')),
);
