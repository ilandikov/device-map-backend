import { HttpRequest } from '@smithy/protocol-http';
import { validateEnvironmentVariables } from '@mancho.devs/validations';

validateEnvironmentVariables(['X_API_KEY', 'APPSYNC_ENDPOINT']);

const { X_API_KEY, APPSYNC_ENDPOINT } = process.env;

export async function sendInternalMutation<TInput>(query: string, input: TInput) {
    const appSyncEndpoint = `${APPSYNC_ENDPOINT}`;
    const url = new URL(appSyncEndpoint);

    const httpRequest = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': `${X_API_KEY}`,
            host: url.host,
        },
        body: JSON.stringify({
            query,
            variables: { input },
        }),
    });

    try {
        const response = await fetch(appSyncEndpoint, httpRequest);
        const data = await response.json();
        console.log('Successfully executed mutation, answer: ', JSON.stringify(data));
    } catch (error) {
        console.log('Error sending internal mutation: ', error);
        throw error;
    }
}
