import { AppSyncIdentityCognito, AppSyncIdentityIAM } from 'aws-lambda';

export const testIdentity: AppSyncIdentityCognito | AppSyncIdentityIAM = {
    accountId: '996818757183',
    cognitoIdentityAuthProvider:
        '"cognito-idp.us-west-2.amazonaws.com/us-west-2_Vks7GkhlO","cognito-idp.us-west-2.amazonaws.com/us-west-2_Vks7GkhlO:CognitoSignIn:d63b43e5-b1d7-4574-b612-bb692135b820"',
    cognitoIdentityAuthType: 'authenticated',
    cognitoIdentityId: 'us-west-2:e8170726-3f84-c570-4235-d02d20e7a270',
    cognitoIdentityPoolId: 'us-west-2:bef27d80-b3fd-4bb5-b586-97238d37f96e',
    sourceIp: ['77.95.57.79'],
    userArn: 'arn:aws:sts::996818757183:assumed-role/betaUser/CognitoIdentityCredentials',
    username: 'AROA6QFYHEY74OZKSOP5O:CognitoIdentityCredentials',
};

export function randomTimestamp() {
    const start = new Date('1970-01-01').getTime();
    const end = new Date().getTime();

    return Math.floor(Math.random() * (end - start + 1) + start);
}
