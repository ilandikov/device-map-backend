import { v4 } from 'uuid';
import { T22CreateDeviceInput, T22CreateDeviceResponse, T22Device } from '@mancho-school-t22/graphql-types';
import { AppSyncIdentity } from 'aws-lambda';
import { DBClient } from '../clients/dynamo-db';

export default async function createDevice(
    dbClient: DBClient,
    createDeviceInput: T22CreateDeviceInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceResponse> {
    const createdDate = Date.now();
    const newDevice: T22Device = {
        id: v4(),
        createdDate: createdDate,
        creatorID: getCreatorID(identity),
        // TODO refactor and set location field explicitly
        ...createDeviceInput,
        approvals: 0,
        lastUpdate: createdDate,
    };

    await dbClient.createDevice(newDevice);

    return { device: newDevice };
}

// TODO rename this function and move to common/appsync-identity or common/app-sync
export function getCreatorID(identity?: AppSyncIdentity): string {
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
