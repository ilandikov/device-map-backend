import { validateEnvironmentVariables } from '@mancho.devs/validations';
import { v4 } from 'uuid';
import { T22Device, T22Location } from '@mancho-school-t22/graphql-types';

validateEnvironmentVariables(['DEVICES_TABLE_NAME']);

export default async function createDevice(location: T22Location, putInDB: () => void) {
    const newDevice: T22Device = {
        id: v4(),
        location,
    };

    putInDB();

    return newDevice;
}
