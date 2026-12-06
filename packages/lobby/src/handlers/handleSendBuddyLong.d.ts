import { BytableMessage } from "@rustymotors/binary";
import { type ServerLogger } from "rusty-motors-shared";
/**
 * Handle NPS_SEND_BUDDY_LONG (opcode 0x93 / 147).
 *
 * Delivers the relay blob to one specific user (filterUserId), same routing
 * as SEND_SINGLE_LONG. The distinction is semantic to the client (buddy
 * relationship context) — the server delivers identically.
 *
 * The 16-byte SEND envelope is rewritten to the 12-byte RECEIVE envelope
 * npslib expects before forwarding.
 */
export declare function handleSendBuddyLong({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
