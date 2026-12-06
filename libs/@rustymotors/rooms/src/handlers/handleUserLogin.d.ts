import { type ISessionStore } from 'rusty-motors-shared';
import type { RoomHandlerArgs, RoomHandlerResult } from './registry.js';
export declare function handleUserLogin({ connectionId, message, log, sessionStore, }: RoomHandlerArgs & {
    sessionStore?: ISessionStore;
}): Promise<RoomHandlerResult>;
