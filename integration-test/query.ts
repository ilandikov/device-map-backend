export const createDeviceQuery = `mutation ($lat: Float!, $lon: Float!) {
    T22CreateDevice(lat: $lat, lon: $lon) {
        id
        location {
            lat
            lon
        }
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
