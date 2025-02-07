import { HttpRequest } from '@smithy/protocol-http';
import { signHttpRequestByUser, testUser } from './cognito-helpers';

describe('cognito helpers tests', () => {
    it('should sign a request and keep its fields', async () => {
        const request = new HttpRequest({
            path: '/somePath',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                host: 'www.myHost.com',
            },
            body: 'bodyData',
        });

        const signedRequest = await signHttpRequestByUser(request, testUser);

        expect(signedRequest.method).toEqual('POST');
        expect(signedRequest.path).toEqual('/somePath');
        expect(signedRequest.body).toEqual('bodyData');
        expect(signedRequest.headers['host']).toEqual('www.myHost.com');

        // This part is dynamic so we cannot test exact values
        expect(signedRequest.headers['authorization']).not.toBeUndefined();
        expect(signedRequest.headers['x-amz-content-sha256']).not.toBeUndefined();
        expect(signedRequest.headers['x-amz-date']).not.toBeUndefined();
        expect(signedRequest.headers['x-amz-security-token']).not.toBeUndefined();
    });
});
