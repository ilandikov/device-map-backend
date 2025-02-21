import { AppSyncRequest, sendAppSyncRequest } from './app-sync-helpers';

export async function sendRequestAndExpectValidResponse<TResolverResponse>(request: AppSyncRequest) {
    const response = await sendAppSyncRequest(request);

    if (!request.resolver) {
        expect(0).toEqual('You have to specify a resolver in the parameters');
        return null as TResolverResponse;
    }

    if (response.data && response.data[request.resolver]) {
        return response.data[request.resolver] as TResolverResponse;
    }

    console.log(JSON.stringify(response));
    expect(response).toEqual(
        'expected to get valid data, but received something else. check resolver and/or the response data. ',
    );

    // This code should never be reached, just need this to have a proper return type
    expect(1).toEqual(2);
    return null as TResolverResponse;
}

export async function sendRequestAndExpectError(request: AppSyncRequest, error: any) {
    const response = await sendAppSyncRequest(request);

    const expectedError = response.errors;

    if (expectedError) {
        expect(expectedError).toEqual([error]);
        return;
    }

    console.log(JSON.stringify(response));
    expect(response).toEqual('expected request to fail, but it was processed well with the following answer');
}

export async function waitSeconds(seconds: number) {
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}
