import { T22DeviceCreatedInput } from '@mancho-school-t22/graphql-types';

export async function deviceCreated(input: T22DeviceCreatedInput) {
    return Promise.resolve(input.device);
}
