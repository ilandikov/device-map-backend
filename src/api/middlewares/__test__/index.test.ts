import { chainHandlers } from '../index';
import { LambdaEvents } from '../../common/appsync-event-types';

describe('chainHandlers() tests', () => {
    it('should call a handler', async () => {
        const handler = jest.fn().mockReturnValue({ handler: true });

        const chainedHandlers = chainHandlers(handler);
        const chainedOutput = await chainedHandlers({} as LambdaEvents);

        expect(handler).toHaveBeenCalledTimes(1);
        expect(chainedOutput).toEqual({ handler: true });
    });

    it('should call all handlers and return the last result', async () => {
        const handler1 = jest.fn().mockReturnValue({ handler1: true });
        const handler2 = jest.fn().mockReturnValue({ handler2: true });
        const handler3 = jest.fn().mockReturnValue({ handler3: true });

        const chainedHandlers = chainHandlers(handler1, handler2, handler3);
        const chainedOutput = await chainedHandlers({} as LambdaEvents);

        expect(handler1).toHaveBeenCalledTimes(1);
        expect(handler2).toHaveBeenCalledTimes(1);
        expect(handler3).toHaveBeenCalledTimes(1);
        expect(chainedOutput).toEqual({ handler3: true });
    });
});
