import { EventsClient } from '../events-client';

export const resolvingEventsClient: jest.Mocked<EventsClient> = {
    createDevice: jest.fn((_) => Promise.resolve()),
    deleteDevice: jest.fn((_, __, ___) => Promise.resolve()),
};

export const rejectingEventsClient: EventsClient = {
    createDevice: () => Promise.reject(new Error('Could not create CREATE DEVICE event')),
    deleteDevice: () => Promise.reject(new Error('Could not create DELETE DEVICE event')),
};
