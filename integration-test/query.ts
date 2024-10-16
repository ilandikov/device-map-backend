import { User } from './cognito-helpers';

export const testUser: User = {
    username: '8qzli5ph46@mailcurity.com',
    password: 'QWEasd123$',
};
const locationFields = '{lat lon}';

const userFields = `{
            id
            groupName
            joinDate
            status
            username
            email
            phoneNumber
            avatar
            point
            __typename
        }`;

const terminalFields = `{address
            approvalsCount
            id
            location ${locationFields}
            notes
            organization
            registrationDate
            status
            user ${userFields}
            __typename
            }`;

export const createDeviceQuery = `mutation CreateDevice($input: CreateDeviceInput!) {
        createDevice(input: $input) {
            ... on Terminal ${terminalFields}
    }
        }`;
