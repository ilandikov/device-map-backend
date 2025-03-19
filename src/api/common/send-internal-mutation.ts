import { HttpRequest } from '@smithy/protocol-http';
import { validateEnvironmentVariables } from '@mancho.devs/validations';

validateEnvironmentVariables(['X_API_KEY']);

const { X_API_KEY } = process.env;

export async function sendInternalMutation<TInput>(query: string, input: TInput) {
    // TODO the endpoint address has to go to the env
    const appSyncEndpoint = 'https://pbnielyuqffgfdujfk3233kyjq.appsync-api.us-west-2.amazonaws.com/graphql';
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
        console.log('Sending device created mutation:');
        const response = await fetch(appSyncEndpoint, httpRequest);
        const data = await response.json();
        console.log('Device created mutation was executed successfully:');
        console.log(JSON.stringify(data));
    } catch (error) {
        console.log('Error sending device created mutation:');
        console.log(error);
        throw error;
    }
}
