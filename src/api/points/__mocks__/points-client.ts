import { PointsClient } from '../points-client';

export const resolvingPointsClient: PointsClient = { addPointsForDeviceApproval: jest.fn() };

export const rejectingPointsClient: PointsClient = {
    addPointsForDeviceApproval: () => Promise.reject(new Error('Could not add user points')),
};
