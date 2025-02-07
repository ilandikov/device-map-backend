import { UsersClient } from '../users-client';
import { PointsClient } from '../../points/points-client';

const resolvingPointsClient: PointsClient = { addPointsForDeviceApproval: jest.fn() };

export const resolvingUsersClient: UsersClient = {
    getUser: (id) => Promise.resolve({ id, points: 100500 }),
    points: resolvingPointsClient,
};

const rejectingPointsClient: PointsClient = {
    addPointsForDeviceApproval: () => Promise.reject(new Error('Could not add user points')),
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user')),
    points: rejectingPointsClient,
};
