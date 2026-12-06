import { BytableMessage } from '@rustymotors/binary';
import { type ServerLogger } from 'rusty-motors-shared';
/**
 * Handle NPS_SEND_NOT_SINGLE_LONG (opcode 0x97 / 151).
 *
 * Channel-relay primitive: forward the blob to every channel member EXCEPT
 * the user identified by filterUserId (typically the sender themselves).
 * Used during race for position updates, score sync, and end-of-race stats.
 *
 * TODO(send-not-single-long): real relay — push blob to every other member's
 *   send queue, keyed by commId. Needs a channel-membership map.
 */
export declare function handleSendNotSingleLong({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
