import { AppSyncIdentity } from 'aws-lambda';

export function getUserID(identity?: AppSyncIdentity): string {
    if (!identity) {
        throw new Error('Error! Identity object is missing');
    }

    if (!('cognitoIdentityAuthProvider' in identity)) {
        throw new Error('Error! cognitoIdentityAuthProvider field is missing the sub field!');
    }

    return getUserIdFromCognitoIdentityAuthProvider(identity.cognitoIdentityAuthProvider);
}

function getUserIdFromCognitoIdentityAuthProvider(_cognitoIdentityAuthProvider: string) {
    const hexChar = '[a-fA-F\\d]';
    const uuidRegex = new RegExp(`${hexChar}{8}-${hexChar}{4}-${hexChar}{4}-${hexChar}{4}-${hexChar}{12}`);
    const match = _cognitoIdentityAuthProvider.match(uuidRegex);

    if (!match) {
        throw new Error('Error! UUID not found in cognitoIdentityAuthProvider field!');
    }

    return match[0];
}
