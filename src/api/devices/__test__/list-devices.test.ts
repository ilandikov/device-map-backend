import { DocumentClient } from 'aws-sdk/clients/dynamodb';
import { listDevices } from '../list-devices';

describe('list devices tests', () => {
    it('should return a list of devices', async () => {
        const scanOutput: DocumentClient.ScanOutput = {
            Items: [{ id: '123' }, { id: '456' }],
        };

        const output = await listDevices(() => Promise.resolve(scanOutput) as any);

        expect(output).toEqual([{ id: '123' }, { id: '456' }]);
    });
});
