import { AuthenticationDetails, CognitoUser, CognitoUserPool, CognitoUserSession } from 'amazon-cognito-identity-js';
import { CognitoIdentityCredentials } from 'aws-sdk';
import { Sha256 } from '@aws-crypto/sha256-js';
import { SignatureV4 } from '@smithy/signature-v4';
import { HttpRequest } from '@smithy/protocol-http';

export interface User {
    username: string;
    password: string;
}

export const testUser: User = {
    username: '8qzli5ph46@mailcurity.com',
    password: 'QWEasd123$',
};

function getCognitoUser(username: string) {
    const cognitoUserPool = new CognitoUserPool({
        UserPoolId: process.env.USER_POOL_ID!,
        ClientId: process.env.COGNITO_CLIENT_ID!,
    });

    return new CognitoUser({ Username: username, Pool: cognitoUserPool });
}

async function emailPasswordSignIn(username: string, password: string): Promise<CognitoUserSession> {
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
        IdentityPoolId: process.env.COGNITO_IDENTITY_POOL_ID!,
        Logins: {
            [`cognito-idp.${process.env.AWS_REGION}.amazonaws.com/${process.env.USER_POOL_ID}`]: jwtToken,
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
        region: process.env.AWS_REGION!,
        sha256: Sha256,
    });

    // sign() returns an interface and not the HttpRequest class, so we need this dirty trick
    const httpRequestAsInterface = await signer.sign(request);
    return new HttpRequest({ ...httpRequestAsInterface });
}

export async function sendAppSyncRequest(request: HttpRequest) {
    const response = await fetch(process.env.APPSYNC_ENDPOINT!, request);

    return await response.json();
}

interface GraphQLQuery {
    query: string;
    variables?: {
        input: any;
    };
}

export async function sendAppSyncRequestAsTestUser(request: GraphQLQuery) {
    const url = new URL(process.env.APPSYNC_ENDPOINT!);

    const httpRequest = new HttpRequest({
        path: url.pathname,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            host: url.host,
        },
        body: JSON.stringify(request),
    });

    const signedHttpRequest = await signHttpRequestByUser(httpRequest, testUser);

    return await sendAppSyncRequest(signedHttpRequest);
}
