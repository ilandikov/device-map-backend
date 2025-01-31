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

export const listDevicesRequest = {
    query: `
query {
    T22ListDevices {
        devices {
            ${T22DeviceFields}
        }
        count
    }
}`,
    variables: {},
};

export const listDevicesOnlyCountRequest = {
    query: `
query {
    T22ListDevices {
        count
    }
}`,
    variables: {},
};

export const getUserQuery = {
    query: `
query {
    T22GetUser {
        id
        points
    }
}`,
    variables: {},
};

export const introspectOperations = {
    query: `
{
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
}`,
    variables: { input: {} },
};

export const introspectTypes = {
    query: `{
  __schema {
    types {
      name
      fields {
        name
      }
    }
  }
}`,
    variables: { input: {} },
};
