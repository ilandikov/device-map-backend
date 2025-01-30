/* External dependencies */
import {
    APIGatewayProxyEvent,
    APIGatewayTokenAuthorizerEvent,
    AppSyncIdentity,
    DynamoDBStreamEvent,
    SQSEvent,
} from 'aws-lambda';
import { BaseTriggerEvent } from 'aws-lambda/trigger/cognito-user-pool-trigger/_common';

export interface AppSyncEvent<Input = any> {
    arguments: Input;
    identity?: AppSyncIdentity;
    info: {
        fieldName: string;
    };
}

export type CognitoEvent = BaseTriggerEvent<string>;

export type LambdaEvents = SQSEvent | APIGatewayProxyEvent | APIGatewayTokenAuthorizerEvent | DynamoDBStreamEvent;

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
