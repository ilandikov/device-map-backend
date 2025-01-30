import { AppSyncIdentity } from 'aws-lambda';
import { DBClient, dynamoDb } from '../clients/dynamo-db';
import { AppSyncEvent } from './appsync-event-types';

export type Resolver<TInput, TOutput> = (
    dbClient: DBClient,
    input: TInput,
    identity: AppSyncIdentity,
) => Promise<TOutput>;

export interface ResolverMap {
    [key: string]: Resolver<any, any>;
}

export function buildHandler<TResolvers extends ResolverMap>(resolvers: TResolvers) {
    return async (event: AppSyncEvent) => {
        const { info, arguments: args } = event;

        const resolver = resolvers[info.fieldName as keyof TResolvers];

        if (!resolver) {
            throw new Error('Unsupported action.');
        }

        return await resolver(dynamoDb, args.input, event.identity);
    };
}
