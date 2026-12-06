import { BytableMessage } from '@rustymotors/binary';
import { type ServerLogger } from 'rusty-motors-shared';
/**
 * Handle NPS_SEND_BUDDY_LONG (opcode 0x93 / 147).
 *
 * Channel-relay primitive: forward the blob to one specific buddy user
 * identified by filterUserId. Wire layout matches the SINGLE-family
 * envelope — see NpsRelaySingleMessage.
 *
 * TODO(send-buddy-long): real relay — look up the buddy connection by
 *   userId (validating the buddy relationship if you want to enforce it)
 *   and push the blob to its send queue.
 */
export declare function handleSendBuddyLong({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
