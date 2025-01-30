import { AppSyncIdentity } from 'aws-lambda';
import { DBClient } from '../clients/dynamo-db';

export type Resolver<TInput, TOutput> = (
    dbClient: DBClient,
    input: TInput,
    identity: AppSyncIdentity,
) => Promise<TOutput>;
