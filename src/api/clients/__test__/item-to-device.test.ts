import { convertItemToDevice } from '../item-to-device';

describe('convertItemToDevice() tests', () => {
    it('should keep all the properties', () => {
        const item = {
            id: 'i should keep all my properties',
            createdDate: 123,
            lastUpdate: 456,
            approvals: 5,
        };

        const device = convertItemToDevice(item);

        expect(device).toEqual({
            id: 'i should keep all my properties',
            createdDate: 123,
            lastUpdate: 456,
            approvals: 5,
        });
    });

    it('should set last update equal to created date', () => {
        const item = { id: 'i should have my last update property', createdDate: 123, approvals: 8 };

        const device = convertItemToDevice(item);

        expect(device).toEqual({
            id: 'i should have my last update property',
            createdDate: 123,
            lastUpdate: 123,
            approvals: 8,
        });
    });

    it('should keep approvals property', () => {
        const item = { id: 'i should keep my approvals property', approvals: 5 };

        const device = convertItemToDevice(item);

        expect(device).toEqual({ id: 'i should keep my approvals property', approvals: 5 });
    });

    it('should set approvals property', () => {
        const item = { id: 'i should gain an approvals property' };

        const device = convertItemToDevice(item);

        expect(device).toEqual({ id: 'i should gain an approvals property', approvals: 0 });
    });
});
