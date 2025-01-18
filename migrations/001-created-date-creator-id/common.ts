import { DocumentClient } from 'aws-sdk/clients/dynamodb';

export const documentClient = new DocumentClient({ region: 'us-west-2' });
export const devicesTable = 'betaT22FinikMapsDevices';
export const dateProvider = () => new Date().getTime().toString();
