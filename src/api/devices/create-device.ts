/* External dependencies */
import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';

/* Local dependencies */
import ddbClient, { DEVICES_TABLE_NAME } from '../clients/db';
import { CreateDeviceInput } from './devices-types';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);

export default async function createDevice(device: CreateDeviceInput) {
    throw new Error('Not implemented');
}
