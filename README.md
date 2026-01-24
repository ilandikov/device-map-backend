# Device Map Developed with Test-Driven Development (Backend)

A serverless GraphQL API demonstrating advanced testing methodologies and clean architecture patterns. Built as the backend for a collaborative device tracking system, this project showcases test-driven development with comprehensive coverage, dependency injection patterns, and architectural excellence. Every component is thoroughly tested with a test-first approach that ensures reliability and maintainability.

The frontend is available at [device-map-frontend](https://github.com/ilandikov/device-map-frontend)

## Technology Stack

TypeScript, AWS Lambda, AWS AppSync, AWS DynamoDB, AWS SQS, AWS Cognito, Jest, GraphQL

## Functionalities

The system provides:

- **Device Management**: CRUD operations for device entities with location data and approval system
- **User Authentication**: AWS Cognito integration with role-based access control  
- **Event Processing**: Asynchronous event handling for device operations via SQS
- **Points System**: Gamification through awarding points for user contributions
- **Real-time Updates**: Event-driven architecture supporting live frontend updates

## Architecture

### Patterns

The backend leverages advanced architectural patterns to ensure scalability, maintainability, and testability:

- **Command Query Responsibility Segregation (CQRS)**: Complete separation between write operations (commands) and read operations (queries), achieving clean separation between write and read operations
- **Event Sourcing**: All state changes are captured as immutable events, providing complete audit trail and replay capabilities. This event-driven architecture uses DynamoDB Streams and SQS for asynchronous processing and real-time updates
- **Dependency Injection**: Clean interfaces enable comprehensive testing and loose coupling

### High-Level Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   AWS AppSync    │    │   AWS Lambda    │
│   (React)       │◄──►│   GraphQL API    │◄──►│   Functions     │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                                       ▲
                       ┌──────────────────┐            │
                       │   AWS Cognito    │            │
                       │   Authentication │◄───────────┤
                       └──────────────────┘            │
                                                       │
                       ┌──────────────────┐            │
                       │   AWS SQS        │◄───────────┤
                       │   Event Queue    │            │
                       └──────────────────┘            │
                                │                      │
                                │                      │
                                ▼                      │
                       ┌─────────────────┐             │
                       │   AWS DynamoDB  │◄────────────┘
                       │   (Read Model)  │
                       └─────────────────┘
```

### CQRS + Event Sourcing Implementation

```
                    COMMAND SIDE (Write Model)
┌────────────────────────────────────────────────────────────┐
│                 Device Events (Lambda)                     │
├──────────────────┬──────────────────┬──────────────────────┤
│  Create Device   │  Approve Device  │    Delete Device     │
│                  │                  │                      │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │    Event Store      │
                    │   (Events Table)    │
                    └─────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │  DynamoDB Streams   │
                    │   (Event Stream)    │
                    └─────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │   AWS SQS Queue     │
                    │   Event Streaming   │
                    └─────────────────────┘
                              │
                    ┌─────────┴────────────────────┐
                    ▼                              ▼
        ┌─────────────────────────┐   ┌─────────────────────────┐
        │ Device Event Processor  │   │ Points Event Processor  │
        │      (Lambda)           │   │      (Lambda)           │
        └─────────────────────────┘   └─────────────────────────┘
                    │                              │
                    ▼                              ▼
        ┌─────────────────────────┐   ┌─────────────────────────┐
        │     Devices (Lambda)    │   │      Users (Lambda)     │
        │  Create|Approve|Delete  │   │     Award Points        │
        └─────────────────────────┘   └─────────────────────────┘
                    │                              │
                    ▼                              ▼
        ┌─────────────────────────┐   ┌─────────────────────────┐
        │   DynamoDB              │   │   DynamoDB              │
        │   (Read Model)          │   │   (Read Model)          │
        │   Devices Table         │   │   Users Table           │
        └─────────────────────────┘   └─────────────────────────┘
                    ▲                              ▲
                    │                              │
            QUERY SIDE (Read Model)          QUERY SIDE (Read Model)
    ┌─────────────────────────────────┐  ┌─────────────────────────────┐
    │        Devices (Lambda)         │  │         Users (Lambda)      │
    ├───────────────────┬─────────────┤  ├─────────────────────────────┤
    │   List Devices    │ Get Device  │  │        Get User             │
    │                   │             │  │                             │
    └───────────────────┴─────────────┘  └─────────────────────────────┘
```

### How CQRS and Event Sourcing Work Together

The CQRS diagram above shows the complete architecture where both patterns work together:

**Event Sourcing in this Architecture:**

- **Event Store**: The "Events Table" in the diagram stores all state changes as immutable events and replay capabilities
- **Event Streaming**: DynamoDB Streams capture changes from the Events Table and feed them to SQS
- **Event Processing**: The Event Processor Lambda consumes events and updates the read models trough dedicated lambdas

**CQRS Benefits:**

- **Commands**: Device Events Lambda handles commands, writing to the Event Store
- **Queries**: Separate Devices Lambda handles queries, reading from read models
- **Scalability**: Read and write operations can be scaled independently

### Implementation

#### Command Handler (Write Model)

From [`src/api/events/create-device-request.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/events/create-device-request.ts):

```typescript
export async function createDeviceRequest(
    events: EventsClient,
    createDeviceInput: T22CreateDeviceRequestInput,
    identity: AppSyncIdentity,
): Promise<T22CreateDeviceRequestResponse> {
    const deviceID = v4();
    await events.createDevice(deviceID, getUserID(identity), createDeviceInput.location);
    return { id: deviceID };
}
```

#### Event Processor (Event Sourcing)

From [`src/api/event-processor/event-processor-handler.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/event-processor/event-processor-handler.ts):

```typescript
export async function deviceEventProcessor(record: SQSRecord, mutationSender: MutationSender) {
    const message = JSON.parse(record.body);
    const newImage = message.detail.dynamodb.NewImage;
    const deviceEvent = DynamoDB.Converter.unmarshall(newImage);

    switch (deviceEvent.event) {
        case DeviceEvent.CREATE:
            await mutationSender<T22CreateDeviceInput>(createDeviceMutation, {
                id: deviceID,
                creatorID: userID,
                location: deviceEvent.location,
            });
            break;
        // ... other event cases
    }
}
```

#### Query Handler (Read Model)

From [`src/api/devices/list-devices.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/devices/list-devices.ts):

```typescript
export async function listDevices(devices: DevicesClient): Promise<T22ListDevicesResponse> {
    const allDevices = await devices.list();
    const notDeletedDevices = allDevices.filter((device) => (device as T22Device).status !== 'DELETED');
    return { devices: notDeletedDevices, count: notDeletedDevices.length };
}
```

## Testing with Dependency Injection

All business logic is designed with dependency injection as a first-class citizen, enabling comprehensive testing through interface-based abstractions. For instance, here is a DynamoDB client interface for the Devices Table:

From [`src/api/clients/devices-client.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/clients/devices-client.ts):

```typescript
export interface DevicesClient {
    list: () => Promise<T22Device[]>;
    create: (device: T22Device) => Promise<void>;
    approve: (id: string) => Promise<void>;
    delete: (id: string) => Promise<void>;
    get: (id: string) => Promise<T22Device>;
}
```

This pattern enables thorough testing with comprehensive mock implementations:

From [`src/api/clients/__mocks__/devices-client.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/clients/__mocks__/devices-client.ts):

```typescript
export const resolvingDevicesClient: jest.Mocked<DevicesClient> = {
    list: jest.fn(() => Promise.resolve([
        {
            id: 'i return two devices. first...',
            createdDate: 1736957513373,
            lastUpdate: 1736957516684,
            creatorID: 'i created the first device',
            location: { lat: 1, lon: 0 },
            approvals: 3,
        },
        // ... more test data
    ])),
    create: jest.fn((_) => Promise.resolve()),
    approve: jest.fn((_) => Promise.resolve()),
    delete: jest.fn((_) => Promise.resolve()),
    get: jest.fn((id) => Promise.resolve(/* test device */)),
};
```

With mocks the tests are structured to be short and human-readable and cover both success and failure scenarios:

From [`src/api/devices/__test__/list-devices.test.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/devices/__test__/list-devices.test.ts):

```typescript
describe('list devices tests', () => {
    it('should return a list of devices that are not deleted', async () => {
        const output = await listDevices(resolvingDevicesClient);

        expect(output).toEqual<T22ListDevicesResponse>({
            devices: [
                {
                    id: 'i return two devices. first...',
                    createdDate: 1736957513373,
                    lastUpdate: 1736957516684,
                    creatorID: 'i created the first device',
                    location: { lat: 1, lon: 0 },
                    approvals: 3,
                },
                // ... more expected devices
            ],
            count: 2,
        });

        expect(resolvingDevicesClient.list).toHaveBeenCalledTimes(1);
        expect(resolvingDevicesClient.list).toHaveBeenNthCalledWith(1);
    });

    it('should throw error', async () => {
        const listDevicesCall = async () => await listDevices(rejectingDevicesClient);
        await expect(listDevicesCall).rejects.toThrow('Could not read devices from DB');
    });
});
```

## Architecture Strengths

### Separation of Concerns

The architecture follows strict separation between business logic, infrastructure concerns, and API layering:

#### Generic Handler Pattern with Type Safety

The architecture uses a **generic handler pattern** that extracts common routing logic into a reusable component, eliminating code duplication across all GraphQL resolvers while ensuring consistent error handling, type safety, and centralized testing of routing logic.

**Generic Handler Usage:**

From [`src/api/devices/devices-handler.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/devices/devices-handler.ts):

```typescript
// Define resolvers' types
interface DeviceResolvers extends ResolverMap {
    T22ListDevices: Resolver<void, T22ListDevicesResponse>;
    T22GetDevice: Resolver<T22GetDeviceInput, T22GetDeviceResponse>;
    // ... other resolvers
}

export const handler = buildHandler<DeviceResolvers>({
    // Implement resolvers with functions that use dependency injection
    T22ListDevices: async () => await listDevices(devicesClient),
    T22GetDevice: async (input) => await getDevice(devicesClient, input),
    // ... other resolvers
});
```

**Generic Handler Implementation:**

From [`src/api/common/build-handler.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/common/build-handler.ts):

```typescript
export type Resolver<TInput, TOutput> = (input: TInput, identity: AppSyncIdentity) => Promise<TOutput>;

export interface ResolverMap {
    [key: string]: Resolver<any, any>;
}

export function buildHandler<TResolvers extends ResolverMap>(resolvers: TResolvers) {
    return async (event: AppSyncEvent) => {
        const { info, arguments: args } = event;
        const resolver = resolvers[info.fieldName as keyof TResolvers];

        if (!resolver) {
            throw new Error('Unsupported action.');
        }

        return await resolver(args.input, event.identity);
    };
}
```

**Generic Handler Testing:**

Since the routing logic is centralized, we test it **once generically** rather than testing it in every handler:

From [`src/api/common/__test__/build-handler.test.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/common/__test__/build-handler.test.ts):

```typescript
it('should throw error for a non-existing field name', async () => {
    const event: AppSyncEvent = {
        arguments: {},
        info: { fieldName: 'notExistingFieldName' },
    };

    await expect(handlerWithMockResolvers(event)).rejects.toThrow('Unsupported action.');
});

it('should call an existing resolver', async () => {
    const event: AppSyncEvent = {
        arguments: { input: { a: 'b' } },
        info: { fieldName: 'existingFieldName' },
        identity: testIdentity,
    };

    await handlerWithMockResolvers(event);

    expect(mockResolvers.existingFieldName).toHaveBeenCalledWith({ a: 'b' }, testIdentity);
});
```

This approach ensures that **individual handlers only need to test their business logic**, while the generic routing logic is thoroughly tested once and reused across the entire application.

#### Business Logic Pure Functions

Business logic is implemented as pure functions that accept dependencies as parameters, making them simply testable:

From [`src/api/devices/create-device.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/devices/create-device.ts):

```typescript
export async function createDevice(devices: DevicesClient, input: T22CreateDeviceInput): Promise<T22Device> {
    const newDevice = buildDevice(input.id, input.creatorID, input.location);
    await devices.create(newDevice);
    return newDevice;
}
```

From [`src/api/devices/__test__/create-device.test.ts`](https://github.com/ilandikov/device-map-backend/blob/master/src/api/devices/__test__/create-device.test.ts):

```typescript
const mockTimestamp = 1577857100000;

beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date(mockTimestamp));
});

afterAll(() => {
    jest.useRealTimers();
});

it('should create device with current timestamp', async () => {
    const response = await createDevice(resolvingDevicesClient, {
        id: 'test-device',
        creatorID: 'user-123',
        location: { lat: 42.8, lon: 74.6 },
    });

    expect(response).toEqual({
        id: 'test-device',
        creatorID: 'user-123',
        location: { lat: 42.8, lon: 74.6 },
        approvals: 0,
        createdDate: mockTimestamp,
        lastUpdate: mockTimestamp,
    });

    expect(resolvingDevicesClient.create).toHaveBeenCalledWith(response);
});
```
