/* External dependencies */
import { validateEnvironmentVariables } from '@mancho.devs/validations';

/* Local dependencies */
import { DeleteDeviceInput } from './devices-types';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);

export default async function deleteDevice(_input: DeleteDeviceInput) {
    throw new Error('Not implemented');
}
