import { type MessageNode, type ServerLogger } from "rusty-motors-shared";
import { BytableBuffer } from "@rustymotors/binary";
/**
 * Thrown by {@link processInput} when an MCOTS message passes the header
 * check and decryption but no handler is registered for its opcode.
 *
 * Carries the numeric `messageCode` so upstream catch sites can recognize
 * the case (e.g. to avoid double-logging — `processInput` already
 * logs positive codes itself).
 */
export declare class UnsupportedMessageCodeError extends Error {
    readonly messageCode: number;
    readonly messageName: string;
    readonly connectionId: string;
    constructor(connectionId: string, messageCode: number, messageName: string);
}
/**
 * @param {object} args
 * @param {string} args.connectionId
 * @param {MessageNode} args.message
 * @param {ServerLogger} [args.log=getServerLogger({ name: "transactionServer" })]
 * @returns {Promise<{
 *     connectionId: string,
 *    messages: BytableBuffer[]
 * }>}
 */
export declare function receiveTransactionsData({ connectionId, message, log, }: {
    connectionId: string;
    message: MessageNode;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableBuffer[];
}>;
/**
 * @param {Buffer} buffer
 * @param {Buffer} buffer2
 */
export declare function verifyLength(buffer: Buffer, buffer2: Buffer): void;
