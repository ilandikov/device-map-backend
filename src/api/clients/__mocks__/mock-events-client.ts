import { EventsClient } from '../events-client';

export const resolvingEventsClient: EventsClient = {
    createDevice: jest.fn().mockImplementation(() => Promise.resolve()),
};

export const rejectingEventsClient: EventsClient = {
    createDevice: () => Promise.reject(new Error('Could not create CREATE DEVICE event')),
};
