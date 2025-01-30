import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';
import { chainHandlers, defaultHandler } from '../middlewares/index';
import { Resolver, ResolverMap, buildHandler } from '../common/build-handler';
import { getUser } from './get-user';

export interface UserResolvers extends ResolverMap {
    T22GetUser: Resolver<void, T22GetUserResponse>;
}

export const handler = chainHandlers(
    defaultHandler,
    buildHandler<UserResolvers>({
        T22GetUser: () =>
            getUser({
                getUser: () => Promise.resolve({} as any),
            }),
    }),
);
