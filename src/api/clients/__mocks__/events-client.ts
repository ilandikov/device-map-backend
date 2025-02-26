import { EventsClient } from '../events-client';

export const resolvingEventsClient: jest.Mocked<EventsClient> = {
    createDevice: jest.fn((_, __, ___, ____) => Promise.resolve()),
    deleteDevice: jest.fn((_, __) => Promise.resolve()),
    approveDevice: jest.fn((_, __) => Promise.resolve()),
};

export const rejectingEventsClient: EventsClient = {
    createDevice: () => Promise.reject(new Error('Could not create CREATE DEVICE event')),
    deleteDevice: () => Promise.reject(new Error('Could not create DELETE DEVICE event')),
    approveDevice: () => Promise.reject(new Error('Could not create APPROVE DEVICE event')),
};
