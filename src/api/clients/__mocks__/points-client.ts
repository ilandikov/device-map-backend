import { PointsClient } from '../points-client';

export const resolvingPointsClient: jest.Mocked<PointsClient> = {
    forDeviceApproval: jest.fn((id, points) => Promise.resolve({ id, points: 1000 + points })),
};

export const rejectingPointsClient: PointsClient = {
    forDeviceApproval: () => Promise.reject(new Error('Could not add user points')),
};
