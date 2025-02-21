import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { DocumentClient } from 'aws-sdk/clients/dynamodb';

validateEnvironmentVariables(['USERS_TABLE_NAME']);

const { USERS_TABLE_NAME } = process.env;

// TODO add T22User type in schema and make this return that field
export interface UsersClient {
    getUser: (id: string) => Promise<{ id: string; points: number }>;
}

export const usersClient: UsersClient = {
    getUser: (id: string) =>
        new DocumentClient()
            .get({ TableName: `${USERS_TABLE_NAME}`, Key: { id } })
            .promise()
            .then((output) => ({
                id,
                points: output.Item?.points ?? 0,
            })),
};
