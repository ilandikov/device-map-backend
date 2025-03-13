import { T22GetUserResponse, T22User } from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { usersClient } from '../clients/users-client';
import { pointsClient } from '../clients/points-client';
import { getUser } from './get-user';
import { awardPoints } from './award-points';

export interface UserResolvers extends ResolverMap {
    T22GetUser: Resolver<void, T22GetUserResponse>;
    // TODO use imported types
    T22AwardPoints: Resolver<{ id: string; points: number }, T22User>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<UserResolvers>({
        T22GetUser: (_, identity) => getUser(usersClient, identity),
        T22AwardPoints: (input) => awardPoints(pointsClient, input),
    }),
);
