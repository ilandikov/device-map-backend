import { Fetch } from '../../points/points-handler';

export const resolvingFetch: jest.Mocked<Fetch> = jest.fn(() => Promise.resolve({} as any));

export const rejectingFetch: jest.Mocked<Fetch> = jest.fn(() => Promise.reject(new Error('Could not send request')));
