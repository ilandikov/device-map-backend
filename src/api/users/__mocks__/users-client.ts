import { UsersClient } from '../users-client';
import { rejectingPointsClient, resolvingPointsClient } from '../../points/__mocks__/points-client';

export const resolvingUsersClient: UsersClient = {
    getUser: (id) => Promise.resolve({ id, points: 100500 }),
    points: resolvingPointsClient,
};

export const rejectingUsersClient: UsersClient = {
    getUser: () => Promise.reject(new Error('Could not get user')),
    points: rejectingPointsClient,
};
