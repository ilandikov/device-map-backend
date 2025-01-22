// TODO extract device object from here and list devices query
export const createDeviceMutation = `mutation ($input: T22CreateDeviceInput!) {
    T22CreateDevice(input: $input) {
        device {
            id
            location {
                lat
                lon
            }
            createdDate
            creatorID
            approvals
            lastUpdate
        }
    }
}`;

// TODO add lastUpdate field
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
            id
            location {
                lat
                lon
            }
            approvals
            lastUpdate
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
