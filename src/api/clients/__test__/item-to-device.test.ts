import { convertItemToDevice } from '../item-to-device';

describe('convertItemToDevice() tests', () => {
    it('should keep created date and last update properties', () => {
        const item = { id: 'i should have keep my last update property', createdDate: 123, lastUpdate: 456 };

        const device = convertItemToDevice(item);

        expect(device).toEqual({
            id: 'i should have keep my last update property',
            createdDate: 123,
            lastUpdate: 456,
        });
    });

    it('should set last update equal to created date', () => {
        const item = { id: 'i should have my last update property', createdDate: 123 };

        const device = convertItemToDevice(item);

        expect(device).toEqual({
            id: 'i should have my last update property',
            createdDate: 123,
            lastUpdate: 123,
        });
    });

    it('should keep approvals property', () => {
        const item = { id: 'i should keep my approvals property', approvals: 5 };

        const device = convertItemToDevice(item);

        expect(device).toEqual({ id: 'i should keep my approvals property', approvals: 5 });
    });
});
