import type { BytableMessage } from '@rustymotors/binary';
import { type ServerLogger, UserInfoMessage } from 'rusty-motors-shared';
export declare function handleSetMyUserData({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: UserInfoMessage[];
}>;
