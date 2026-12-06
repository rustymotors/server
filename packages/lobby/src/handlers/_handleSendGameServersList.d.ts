import { BytableMessage } from '@rustymotors/binary';
import { ServerLogger } from '@rustymotors/logging';
export declare function handleSendGameServersList({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
