/* External dependencies */
import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import chunk from 'lodash.chunk';
import orderBy from 'lodash.orderby';

/* Local dependencies */
import { Batches, NameValueType } from '../common/api-types';

export const { DEVICES_TABLE_NAME, STAGE, USERS_TABLE_NAME } = process.env;

const ddbClient = new DocumentClient();

export const MAX_DYNAMODB_GET_BATCH_SIZE = 25;

export default ddbClient;

export enum SortDirection {
    ASC = 'ASC',
    DESC = 'DESC',
}

export async function queryAll(params: DocumentClient.QueryInput): Promise<DocumentClient.QueryOutput> {
    return fetchAll(params, 'query');
}

export async function scanAll(
    params: DocumentClient.ScanInput,
): Promise<{ fetchCount: number } & DocumentClient.ScanOutput> {
    return fetchAll(params, 'scan');
}

async function fetchAll(
    params: DocumentClient.ScanInput,
    operationName: string = 'scan',
): Promise<{ fetchCount: number } & DocumentClient.ScanOutput> {
    const items = [];
    let exclusiveStartKey;
    let count = 0;
    let fetchCount = 0;

    do {
        // `ExclusiveStartKey` allows to continue fetching more items starting from
        // the item after the last item in the previous response.
        exclusiveStartKey && (params.ExclusiveStartKey = exclusiveStartKey);

        const { Items, LastEvaluatedKey, Count }: DocumentClient.ScanOutput = await (ddbClient as any)
            // eslint-disable-next-line no-unexpected-multiline
            [operationName](params)
            .promise();

        if (Items && Items.length) {
            items.push(...(Items as any));
        }

        if (Count) {
            count += Count;
        }

        fetchCount++;
        exclusiveStartKey = LastEvaluatedKey;
    } while (exclusiveStartKey);

    return {
        Count: items.length || count,
        Items: items,
        fetchCount,
    };
}

export function extractItemsForPage(from: number, size: number) {
    return function ({ Count, Items }: DocumentClient.ScanOutput | DocumentClient.QueryOutput) {
        const itemsCount = Items?.length || 0;
        const items = from < itemsCount ? Items!.slice(from, from + size) : [];

        return {
            Count,
            Items: items,
        };
    };
}

export function sortItemsBy(field: string, direction: SortDirection = SortDirection.DESC) {
    return function ({ Count, Items }: DocumentClient.ScanOutput) {
        return {
            Count,
            Items: orderBy(Items, field, direction.toLowerCase() as any),
        };
    };
}

export async function getItemBy(
    tableName: string,
    id: string,
    sortKey?: NameValueType,
    expressionAttributeNames?: DocumentClient.ExpressionAttributeNameMap,
    projectionExpression?: DocumentClient.ProjectionExpression,
) {
    const key = sortKey
        ? {
              id: id,
              [sortKey.name]: sortKey.value,
          }
        : {
              id: id,
          };

    const params: DocumentClient.GetItemInput = {
        TableName: tableName,
        Key: key,
        ExpressionAttributeNames: expressionAttributeNames,
        ProjectionExpression: projectionExpression,
    };

    const { Item } = await ddbClient.get(params).promise();

    return Item as any;
}

export function isProdStage() {
    // In production the stage value is not set, i.e. it is empty/undefined/falsy.
    // Dev stages like beta will have the value set like 'beta'.
    return !STAGE;
}

export async function batchGet(primaryKeys: DocumentClient.Key[], tableName: string): Promise<DocumentClient.ItemList> {
    // BatchGet can fetch up to 25 items at a time.
    const batches: Batches[] = chunk(primaryKeys, MAX_DYNAMODB_GET_BATCH_SIZE);

    const results = await Promise.all(
        batches.map(async (batch: Batches) => {
            const params: DocumentClient.BatchGetItemInput = {
                RequestItems: {
                    [tableName]: {
                        Keys: batch,
                    },
                },
            };

            const { Responses } = await ddbClient.batchGet(params).promise();

            return (Responses || {})[tableName];
        }),
    );

    return results.flat();
}

interface CancellationReason {
    Code: string;
    Message: string;
}

export async function transactWrite(params: DocumentClient.TransactWriteItemsInput): Promise<void> {
    console.log('transactWrite params', JSON.stringify(params));

    try {
        const request = ddbClient.transactWrite(params);

        request.on('extractError', (response) => {
            if (response.error) {
                (response.error as any).cancellationReasons = JSON.parse(
                    response.httpResponse.body.toString(),
                ).CancellationReasons;
            }
        });

        await request.promise();
    } catch (err: any) {
        // Multiple transactions updating the same items simultaneously
        // can cause conflicts that cancel the transactions.
        if (err.code === 'TransactionCanceledException') {
            console.info('CancellationReasons', err.cancellationReasons);

            if (err.cancellationReasons && err.cancellationReasons.length) {
                const retriableTransactionCancellation = err.cancellationReasons.some(
                    (cancellationReason: CancellationReason) => {
                        return cancellationReason.Code === 'TransactionConflict';
                    },
                );

                // If any of the transaction errors is retriable, retry.
                if (retriableTransactionCancellation) {
                    console.log('Retrying a canceled transaction.');

                    return transactWrite(params);
                }
            }
        }

        throw err;
    }
}
