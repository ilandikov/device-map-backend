/* External dependencies */
import { validateEnvironmentVariables } from '@mancho.devs/validations';

/* Local dependencies */
import { CreateDeviceInput } from './devices-types';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);

export default async function createDevice(_device: CreateDeviceInput) {
    throw new Error('Not implemented');
}
