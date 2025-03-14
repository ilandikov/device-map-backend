import { SQSBatchResponse, SQSEvent, SQSRecord } from 'aws-lambda';
import { SQSBatchItemFailure } from 'aws-lambda/trigger/sqs';

type SQSConsumer = (event: SQSEvent) => Promise<SQSBatchResponse>;

export type MutationSender = <TInput>(query: string, input: TInput) => Promise<void>;

type RecordProcessor = (record: SQSRecord, sendInternalMutation: MutationSender) => Promise<void>;

export function buildSQSConsumer(recordProcessor: RecordProcessor, mutationSender: MutationSender): SQSConsumer {
    return async function (event: SQSEvent) {
        const batchItemFailures: SQSBatchItemFailure[] = [];

        const recordProcessingResults = event.Records.map((record) =>
            recordProcessor(record, mutationSender).catch(() =>
                batchItemFailures.push({ itemIdentifier: record.messageId }),
            ),
        );
        await Promise.allSettled(recordProcessingResults);

        return { batchItemFailures };
    };
}
