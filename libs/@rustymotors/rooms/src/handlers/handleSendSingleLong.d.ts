import { BytableMessage } from '@rustymotors/binary';
import { type ServerLogger } from 'rusty-motors-shared';
/**
 * Handle NPS_SEND_SINGLE_LONG (opcode 0x95 / 149).
 *
 * Channel-relay primitive: forward the blob to one specific user identified
 * by filterUserId (a direct message). Wire layout matches the SINGLE-family
 * envelope — see NpsRelaySingleMessage.
 *
 * TODO(send-single-long): real relay — look up the recipient connection by
 *   userId and push the blob to its send queue. No-op for single-player.
 */
export declare function handleSendSingleLong({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
