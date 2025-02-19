import { PointsClient } from '../../clients/points-client';

export const resolvingPointsClient: PointsClient = { forDeviceApproval: jest.fn() };

export const rejectingPointsClient: PointsClient = {
    forDeviceApproval: () => Promise.reject(new Error('Could not add user points')),
};
