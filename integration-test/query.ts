const T22DeviceFields = `
    id
    location {
        lat
        lon
    }
    createdDate
    creatorID
    approvals
    lastUpdate
`;

export const createDeviceRequestMutation = `mutation ($input: T22CreateDeviceRequestInput!) {
    T22CreateDeviceRequest(input: $input) {
        id
    }
}`;

export const approveDeviceRequestMutation = `mutation ($input: T22ApproveDeviceRequestInput!) {
    T22ApproveDeviceRequest(input: $input) {
        id
    }
}`;

export const deleteDeviceRequestMutation = `mutation ($input: T22DeleteDeviceRequestInput!) {
    T22DeleteDeviceRequest(input: $input) {
        id
    }
}`;

export const listDevicesQuery = `query {
    T22ListDevices {
        devices {
            ${T22DeviceFields}
        }
        count
    }
}`;

export const getDeviceQuery = `query ($input: T22GetDeviceInput!) {
    T22GetDevice(input: $input) {
        device {
            ${T22DeviceFields}
        }
    }
}`;

export const getUserQuery = `query {
    T22GetUser {
        user {
            id
            points
        }
    }
}`;

export const getAddressQuery = `query ($input: T22GetAddressInput!) {
    T22GetAddress(input: $input) {
        address {
            line1
            line2
        }
    }
}`;

export const introspectOperations = `{
    __schema {
        queryType {
          fields {
            name
          }
        }
        mutationType {
          fields {
            name
          }
        }
        subscriptionType {
          fields {
            name
          }
        }
    }
}`;

export const introspectTypes = `{
    __schema {
        types {
          name
          fields {
            name
          }
        }
    }
}`;
