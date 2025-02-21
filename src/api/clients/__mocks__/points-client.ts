import { PointsClient } from '../points-client';

export const resolvingPointsClient: jest.Mocked<PointsClient> = {
    forDeviceApproval: jest.fn((_, __, ___) => Promise.resolve()),
};

export const rejectingPointsClient: jest.Mocked<PointsClient> = {
    forDeviceApproval: jest.fn((_, __, ___) => Promise.reject(new Error('Could not add user points'))),
};
