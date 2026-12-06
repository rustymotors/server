import { BytableMessage } from "@rustymotors/binary";
import { type ServerLogger } from "rusty-motors-shared";
/**
 * Handle NPS_SEND_SINGLE_LONG (opcode 0x95 / 149).
 *
 * Delivers the relay blob to one specific user (filterUserId). The 16-byte
 * SEND envelope is rewritten to the 12-byte RECEIVE envelope npslib expects
 * before forwarding — skipping this causes FIRST_CONTACT to be silently
 * dropped on the recipient.
 */
export declare function handleSendSingleLong({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
