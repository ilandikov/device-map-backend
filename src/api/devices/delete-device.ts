/* External dependencies */

/* Local dependencies */

import { DBClient } from '../clients/dynamo-db';

export default async function deleteDevice(_dbClient: DBClient, input: any) {
    throw new Error('Not implemented. Received input: ' + JSON.stringify(input));
}
