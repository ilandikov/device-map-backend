import { chainHandlers, defaultHandler } from '../middlewares/index';

export const handler = chainHandlers(defaultHandler);
