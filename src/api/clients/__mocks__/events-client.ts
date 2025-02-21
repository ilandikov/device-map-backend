import { EventsClient } from '../events-client';

export const resolvingEventsClient: jest.Mocked<EventsClient> = {
    createDevice: jest.fn().mockImplementation(() => Promise.resolve()),
};

export const rejectingEventsClient: jest.Mocked<EventsClient> = {
    createDevice: jest.fn((_) => Promise.reject(new Error('Could not create CREATE DEVICE event'))),
};
