import { AppSyncEvent } from '../appsync-event-types';
import { dynamoDb } from '../../clients/dynamo-db';
import { Resolver, ResolverMap, buildHandler } from '../build-handler';
import { testIdentity } from '../../devices/__test__/testHelpers';

describe('devices handler tests', () => {
    interface MockResolvers extends ResolverMap {
        existingFieldName: Resolver<{ input: string }, { output: string }>;
    }

    const mockResolvers: MockResolvers = {
        existingFieldName: jest.fn(),
    };

    const handlerWithMockResolvers = buildHandler(mockResolvers);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should throw error for an non existing field name', async () => {
        const event: AppSyncEvent = {
            arguments: {},
            info: {
                fieldName: 'notExistingFieldName',
            },
        };

        await expect(handlerWithMockResolvers(event)).rejects.toThrow('Unsupported action.');
    });

    it('should call an existing resolver', async () => {
        const event: AppSyncEvent = {
            arguments: {
                input: { a: 'b' },
            },
            info: {
                fieldName: 'existingFieldName',
            },
            identity: testIdentity,
        };

        await handlerWithMockResolvers(event);

        expect(mockResolvers.existingFieldName).toHaveBeenCalledTimes(1);
        expect(mockResolvers.existingFieldName).toHaveBeenCalledWith(dynamoDb, { a: 'b' }, testIdentity);
    });
});
