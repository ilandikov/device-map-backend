import { chainHandlers, defaultHandler } from '../middlewares/index';
import { ResolverMap, buildHandler } from '../common/build-handler';

interface AddressResolvers extends ResolverMap {}

export const handler = chainHandlers(defaultHandler, buildHandler<AddressResolvers>({}));
