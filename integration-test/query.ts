export const createDeviceQuery = `mutation ($input: T22CreateDeviceInput!) {
    T22CreateDevice(input: $input) {
        device {
            id
            location {
                lat
                lon
            }
        }
    }
}`;

export const listDevices = `
query {
    T22ListDevices {
        devices {
            id
            location {
                lat
                lon
            }
        }
        count
    }
}`;

export const listDevicesRequest = {
    query: listDevices,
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
