import { chainHandlers, defaultHandler } from '../middlewares/index';
import { ResolverMap, buildHandler } from '../common/build-handler';

export interface UserResolvers extends ResolverMap {}

export const handler = chainHandlers(defaultHandler, buildHandler<UserResolvers>({} as any));
