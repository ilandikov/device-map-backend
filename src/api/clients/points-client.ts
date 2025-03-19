import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { T22User } from '@mancho-school-t22/graphql-types';

validateEnvironmentVariables(['USERS_TABLE_NAME']);

const { USERS_TABLE_NAME } = process.env;

export interface PointsClient {
    forDeviceApproval: (userID: string, points: number) => Promise<T22User>;
}

export const usersTableName = `${USERS_TABLE_NAME}`;
