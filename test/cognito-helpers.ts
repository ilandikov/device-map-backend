import { AuthenticationDetails, CognitoUser, CognitoUserPool, CognitoUserSession } from 'amazon-cognito-identity-js';
import { CognitoIdentityCredentials } from 'aws-sdk';
import { Sha256 } from '@aws-crypto/sha256-js';
import { SignatureV4 } from '@smithy/signature-v4';
import { HttpRequest } from '@smithy/protocol-http';

export interface User {
    username: string;
    password: string;
}

const endpoint = 'https://dqelwp6fsbhxhip2nizdaiy4ne.appsync-api.us-west-2.amazonaws.com/graphql';

function getCognitoUser(username: string) {
    const cognitoUserPool = new CognitoUserPool({
        UserPoolId: 'us-west-2_Vks7GkhlO',
        ClientId: '7nm1627efll9vkbn9dnqhimp4g',
    });

    return new CognitoUser({ Username: username, Pool: cognitoUserPool });
}

export async function emailPasswordSignIn(username: string, password: string): Promise<CognitoUserSession> {
    return new Promise((resolve, reject) => {
        const cognitoAuthDetails = new AuthenticationDetails({
            Username: username,
            Password: password,
        });

        const cognitoUser = getCognitoUser(username);
        cognitoUser.setAuthenticationFlowType('USER_PASSWORD_AUTH');
        cognitoUser.authenticateUser(cognitoAuthDetails, {
            onSuccess: (session) => resolve(session),
            onFailure: reject,
        });
    });
}

async function getCognitoIdentityCredentials(username: string, password: string): Promise<CognitoIdentityCredentials> {
    const session = await emailPasswordSignIn(username, password);
    const jwtToken = session.getIdToken().getJwtToken();

    const cognitoIdentityCredentials = new CognitoIdentityCredentials({
        IdentityPoolId: 'us-west-2:bef27d80-b3fd-4bb5-b586-97238d37f96e',
        Logins: {
            ['cognito-idp.us-west-2.amazonaws.com/us-west-2_Vks7GkhlO']: jwtToken,
        },
    });

    await new Promise((resolve) => {
        cognitoIdentityCredentials.get(function () {
            resolve('Credentials extracted');
        });
    });
    return cognitoIdentityCredentials;
}

export async function signHttpRequestByUser(request: HttpRequest, user: User) {
    const cognitoIdentityCredentials = await getCognitoIdentityCredentials(user.username, user.password);

    const signer = new SignatureV4({
        credentials: cognitoIdentityCredentials,
        service: 'appsync',
        region: 'us-west-2',
        sha256: Sha256,
    });

    return await signer.sign(request);
}

export async function sendGraphQLRequestAsUser(badQuery: string, user: User) {
    const url = new URL(endpoint);

    const request = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            host: url.host,
        },
        body: JSON.stringify({ query: badQuery }),
    });

    const signedRequest = await signHttpRequestByUser(request, user);

    const response = await fetch(endpoint, signedRequest);

    return await response.json();
}
