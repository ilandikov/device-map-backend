import { DataFetcher } from '../../points/points-handler';

export const resolvingFetcher: jest.Mocked<DataFetcher> = jest.fn(() => Promise.resolve({} as any));

export const rejectingFetcher: jest.Mocked<DataFetcher> = jest.fn(() =>
    Promise.reject(new Error('Could not send request')),
);
