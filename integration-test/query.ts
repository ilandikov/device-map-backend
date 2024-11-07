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

export const listDevices = `
query {
    T22ListDevices {
        id
        location {
            lat
            lon
        }
    }
}`;

export const listDevicesRequest = {
    query: listDevices,
    variables: {
        input: {},
    },
};
