import { sendAppSyncRequest } from './app-sync-helpers';
import { introspectOperations, introspectTypes } from './query';

async function getSchema(request: { variables: { input: {} }; query: string }) {
    const response = await sendAppSyncRequest({ ...request, user: null }, {});

    expect(response.data.__schema).toBeTruthy();

    return response.data.__schema;
}

describe('schema tests', () => {
    const T22 = (field: any) => field.name.startsWith('T22');
    const byName = (field: any) => field.name;

    it.each(['query', 'mutation', 'subscription'])('should verify %s operations', async (operation) => {
        const schema = await getSchema(introspectOperations);

        const T22Queries = schema[`${operation}Type`].fields.filter(T22).sort(byName);
        expect(T22Queries).toMatchSnapshot();
    });

    it('should verify types', async () => {
        const schema = await getSchema(introspectTypes);

        const T22Types = schema.types.filter(T22).sort(byName);
        expect(T22Types).toMatchSnapshot();
    });
});
