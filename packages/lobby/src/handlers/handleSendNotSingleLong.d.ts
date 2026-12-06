import { BytableMessage } from "@rustymotors/binary";
import { type ServerLogger } from "rusty-motors-shared";
/**
 * Handle NPS_SEND_NOT_SINGLE_LONG (opcode 0x97 / 151).
 *
 * Delivers the relay blob to every channel member EXCEPT filterUserId
 * (typically the sender). Used for position updates, score sync, and
 * end-of-race stats during a live race.
 *
 * The 16-byte SEND envelope is rewritten to the 12-byte RECEIVE envelope
 * npslib expects before forwarding.
 */
export declare function handleSendNotSingleLong({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
