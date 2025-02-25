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

export const createDeviceMutation = `mutation ($input: T22CreateDeviceInput!) {
    T22CreateDevice(input: $input) {
        device {
            ${T22DeviceFields}
        }
    }
}`;

export const deviceCreatedMutation = `mutation T22DeviceCreated($input: T22DeviceCreatedInput!) {
    T22DeviceCreated(input: $input) {
        ${T22DeviceFields}
    }
}`;

export const approveDeviceMutation = `mutation ($input: T22ApproveDeviceInput!) {
    T22ApproveDevice(input: $input) {
        id
        lastUpdate
    }
}`;

export const deleteDeviceMutation = `mutation ($input: T22DeleteDeviceInput!) {
    T22DeleteDevice(input: $input) {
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
