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
    arguments: Input | any;
    identity?: AppSyncIdentity;
    info: {
        fieldName: string;
    };
}

export type CognitoEvent = BaseTriggerEvent<string>;

export type LambdaEvents = SQSEvent | APIGatewayProxyEvent | APIGatewayTokenAuthorizerEvent | DynamoDBStreamEvent;
