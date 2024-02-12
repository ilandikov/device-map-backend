/* External dependencies */
import { CognitoIdentityServiceProvider } from 'aws-sdk';

export const {
  USER_POOL_ID,
  TEST_PHONES,
} = process.env;

const cognitoIdentityServiceProvider = new CognitoIdentityServiceProvider();

export default cognitoIdentityServiceProvider;
