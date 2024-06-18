import { HttpRequest } from '@smithy/protocol-http';
import { signHttpRequestByUser } from './cognito-helpers';
import { User } from './endpoint.test';

const user: User = {
    username: '8qzli5ph46@mailcurity.com',
    password: 'QWEasd123$',
};

describe('signHttpRequestByUser() tests', () => {
    it('should sign an http request and keep its fields', async () => {
        const helloWorldQuery = `
    query {
      hello
    }
    `;

        const helloRequest = new HttpRequest({
            path: '/somePath',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                host: 'www.myHost.com',
            },
            body: 'bodyData',
        });

        const signedHelloRequest = await signHttpRequestByUser(helloRequest, user);

        expect(signedHelloRequest.method).toEqual('POST');
        expect(signedHelloRequest.path).toEqual('/somePath');
        expect(signedHelloRequest.body).toEqual('bodyData');
        expect(signedHelloRequest.headers['host']).toEqual('www.myHost.com');

        // This part is dynamic so we cannot test exact values
        expect(signedHelloRequest.headers['authorization']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-content-sha256']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-date']).not.toBeUndefined();
        expect(signedHelloRequest.headers['x-amz-security-token']).not.toBeUndefined();
    });
});
