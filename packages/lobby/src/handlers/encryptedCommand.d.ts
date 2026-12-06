import { type ServerLogger } from 'rusty-motors-shared';
import { type BytableMessage, BytableBuffer } from '@rustymotors/binary';
/**
 * Array of supported command handlers
 *
 * @type {{
 *  opCode: number,
 * name: string,
 * handler: (args: {
 * connectionId: string,
 * message: BytableMessage,
 * log: ServerLogger,
 * }) => Promise<{
 * connectionId: string,
 * messages: BytableMessage[],
 * }>}[]}
 */
export declare const messageHandlers: {
    opCode: number;
    name: string;
    handler: (args: {
        connectionId: string;
        message: BytableMessage;
        log: ServerLogger;
    }) => Promise<{
        connectionId: string;
        messages: BytableMessage[];
    }>;
}[];
/**
 * Takes an plaintext command packet and return the encrypted bytes
 *
 * @param {object} args
 * @param {string} args.connectionId
 * @param {LegacyMessage | MessageBuffer} args.message
 * @param {ServerLogger} [args.log] Logger
 * @returns {Promise<{
 * connectionId: string,
 * message: LegacyMessage | MessageBuffer,
 * }>}
 */
export declare function encryptCmd({ connectionId, message, }: {
    connectionId: string;
    message: BytableMessage;
    logger?: ServerLogger;
}): {
    connectionId: string;
    message: BytableMessage;
};
export type NpsCommandHandler = {
    opCode: number;
    name: string;
    handler: (args: {
        connectionId: string;
        message: BytableMessage;
        log?: ServerLogger;
    }) => Promise<{
        connectionId: string;
        messages: BytableMessage[];
    }>;
};
/**
 *
 *
 * @param {object} args
 * @param {string} args.connectionId
 * @param {BytableMessage} args.message
 * @param {ServerLogger} [args.log=getServerLogger({ name: "Lobby" })]
  * @returns {Promise<{
*  connectionId: string,
* messages: BytableBuffer[],
* }>}

 */
export declare function handleEncryptedNPSCommand({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableBuffer[];
}>;
