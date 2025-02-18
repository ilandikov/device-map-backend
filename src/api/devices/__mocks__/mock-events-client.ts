import { EventsClient } from '../../clients/events-client';

export const resolvingEventsClient: EventsClient = {
    createDeviceEvent: jest.fn().mockImplementation(() => Promise.resolve()),
};

export const rejectingEventsClient: EventsClient = {
    createDeviceEvent: () => Promise.reject(new Error('Could not create CREATE DEVICE event')),
};
