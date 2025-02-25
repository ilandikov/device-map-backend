import { EventsClient } from '../events-client';

export const resolvingEventsClient: jest.Mocked<EventsClient> = {
    createDevice: jest.fn((_) => Promise.resolve()),
};

export const rejectingEventsClient: EventsClient = {
    createDevice: () => Promise.reject(new Error('Could not create CREATE DEVICE event')),
};
