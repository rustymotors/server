import { BytableBuffer, BytableMessage } from '@rustymotors/binary';
import { type ServerLogger } from 'rusty-motors-shared';
export declare function handleEncryptedCommand({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableBuffer[];
}>;
