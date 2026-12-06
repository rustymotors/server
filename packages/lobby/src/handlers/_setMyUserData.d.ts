import { type ServerLogger } from 'rusty-motors-shared';
import type { BytableMessage } from '@rustymotors/binary';
export declare function _setMyUserData({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
