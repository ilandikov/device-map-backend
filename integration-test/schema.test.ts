import { sendAppSyncRequest } from './app-sync-helpers';
import { introspectOperations, introspectTypes } from './query';

describe('schema tests', () => {
    const T22 = (field: any) => field.name.startsWith('T22');
    const byName = (field: any) => field.name;

    function testSchemaFields(schemaFields: any) {
        const sortedSchemaFields = schemaFields.filter(T22).sort(byName);
        expect(sortedSchemaFields).toMatchSnapshot();
    }

    it.each(['query', 'mutation', 'subscription'])('should verify %s operations', async (operation) => {
        const response = await sendAppSyncRequest({
            query: introspectOperations,
            input: {},
            user: null,
        });

        const schema = response.data.__schema;
        expect(schema).toBeTruthy();

        const operationFields = schema[`${operation}Type`].fields;
        testSchemaFields(operationFields);
    });

    it('should verify types', async () => {
        const response = await sendAppSyncRequest({
            query: introspectTypes,
            input: {},
            user: null,
        });

        const schema = response.data.__schema;
        expect(schema).toBeTruthy();

        const typeFields = schema.types;
        const T22Types = typeFields.filter(T22).sort(byName);
        expect(T22Types).toMatchSnapshot();
    });
});
