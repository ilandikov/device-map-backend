import { T22GetUserResponse } from '@mancho-school-t22/graphql-types';

export interface UsersClient {
    getUser: () => Promise<T22GetUserResponse>;
}
