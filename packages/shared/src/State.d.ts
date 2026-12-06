/**
 * @fileoverview State management for the gateway server.
 * @module shared/state
 * @exports GatewayServer/State
 *
 */
import type { Cipher, Decipher } from "crypto";
import type { BufferSerializer } from "rusty-motors-protocol";
import type { ServerLogger } from "../index.js";
import type { BytableBuffer } from "@rustymotors/binary";
/**
 * State management for the gateway server.
 *
 * This file contains the state management for the gateway server. It is
 * responsible for keeping track of the state of the server, including
 * connections, encryption, and sessions.
 *
 * @example
 * ```ts
 * import { createInitialState, addSocket, removeSocket } from "./state.js";
 *
 * const state = createInitialState();
 *
 * const wrappedSocket = wrapSocket(socket, connectionId);
 *
 *
 *
 */
/**
 * @external crypto
 * @see {@link https://nodejs.org/api/crypto.html}
 */
/**
 * A pair of encryption ciphers.
 */
export declare class McosEncryptionPair {
    _cipher: Cipher;
    _decipher: Decipher;
    /**
     * Create a new encryption pair.
     *
     * This function creates a new encryption pair. It is used to encrypt and
     * decrypt data sent to and from the client.
     *
     * @param {module:crypto.Cipher} cipher The cipher to use for encryption.
     * @param {module:crypto.Decipher} decipher The decipher to use for decryption.
     */
    constructor(cipher: Cipher, decipher: Decipher);
    /**
     * @param {Buffer} data The data to encrypt.
     * @returns {Buffer} The encrypted data.
     */
    encrypt(data: Buffer): Buffer;
    /**
     * @param {Buffer} data The data to decrypt.
     * @returns {Buffer} The decrypted data.
     */
    decrypt(data: Buffer): Buffer;
}
/**
 * The encryption settings for a session.
 */
export declare class McosEncryption {
    connectionId: string;
    _commandEncryptionPair: McosEncryptionPair;
    _dataEncryptionPair: McosEncryptionPair;
    /**
     * Create a new encryption object.
     *
     * @param {object} args
     * @param {string} args.connectionId The connection id of the session that
     *                                   this encryption is for.
     * @param {McosEncryptionPair} args.commandEncryptionPair The encryption
     *                                                        pair for
     *                                                       command packets.
     * @param {McosEncryptionPair} args.dataEncryptionPair The encryption pair
     *                                                    for data packets.
     */
    constructor({ connectionId, commandEncryptionPair, dataEncryptionPair, }: {
        connectionId: string;
        commandEncryptionPair: McosEncryptionPair;
        dataEncryptionPair: McosEncryptionPair;
    });
    get commandEncryption(): McosEncryptionPair;
    get dataEncryption(): McosEncryptionPair;
}
/**
 * A client session.
 */
export declare class McosSession {
    connectionId: string;
    gameId: number;
    /**
     * Create a new session.
     *
     * @param {object} args
     * @param {string} args.connectionId A unique identifier for this session.
     * @param {number} args.username The username of the user who owns this
     *                              session.
     */
    constructor({ connectionId, gameId, }: {
        connectionId: string;
        gameId: number;
    });
}
type OnDataHandlerArgs = {
    connectionId: string;
    message: BufferSerializer;
    log?: ServerLogger;
};
export interface ServiceResponse {
    connectionId: string;
    messages: BytableBuffer[];
}
export type OnDataHandler = (args: OnDataHandlerArgs) => Promise<ServiceResponse>;
/**
 * @param {OnDataHandlerArgs} args The arguments for the handler.
 * @returns {ServiceResponse} The
 *                                                                     response
 *                                                                  to the
 *                                                            data.
 */
/**
 * @param {State} state The state to save.
 * @returns {void}
 */
/**
 * The state of the gateway server.
 *
 * This is the state of the gateway server. It is responsible for keeping track
 * of the state of the server, including connections, encryption, and sessions.
 * @global
 * @interface
 */
export interface State {
    filePaths: Record<string, string>;
    encryptions: Record<string, McosEncryption>;
    sessions: Record<string, McosSession>;
    save: (state?: State) => void;
}
/**
 * Create the initial state.
 *
 * This function creates the initial state for the gateway server.
 * You should call save on the returned state to save it to the database.
 *
 * @param {object} args
 * @param {StateSaveFunction} [args.saveFunction=saveStateToDatabase] The
 *                                                                       save
 *                                                                    function
 *                                                                 to use.
 *                                                                Defaults
 *                                                            to
 *                                                        saveStateToDatabase.
 * @returns The initial state.
 */
export declare function createInitialState({ saveFunction, }: {
    saveFunction?: (state: State) => void;
}): State;
/**
 * Add an encryption to the state.
 *
 * This function adds an encryption to the state.
 * The returned state is a new state object, and the original state is not
 * modified. You should then call the save function on the new state to update
 * the database.
 *
 * @param {State} state The state to add the encryption to.
 * @param {McosEncryption} encryption The encryption to add to the state.
 * @returns {State} - The state with the encryption added.
 */
export declare function addEncryption(state: State, encryption: McosEncryption): State;
/**
 * Get an encryption from the state.
 *
 * This function gets an encryption from the state.
 *
 * @param {State} state The state to get the encryption from.
 * @param {string} connectionId The connection id of the encryption to get.
 * @returns {McosEncryption | undefined} The encryption with the given connection id, or undefined if no encryption
 */
export declare function getEncryption(state: State, connectionId: string): McosEncryption | undefined;
/**
 * Update an encryption in the state.
 *
 * This function updates an encryption in the state.
 * The returned state is a new state object, and the original state is not
 * modified. You should then call the save function on the new state to update
 * the database.
 *
 * @param {State} state The state to update the encryption in.
 * @param {McosEncryption} encryption The encryption to update in the state.
 * @returns {State} The state with the encryption updated.
 */
export declare function updateEncryption(state: State, encryption: McosEncryption): State;
/**
 * Remove an encryption from the state.
 *
 * This function removes an encryption from the state.
 * The returned state is a new state object, and the original state is not
 * modified. You should then call the save function on the new state to update
 * the database.
 *
 * @param state {State} The state to remove the encryption from.
 * @param {string} connectionId The connection id of the encryption to remove.
 * @returns {State} The state with the encryption removed.
 */
export declare function removeEncryption(state: State, connectionId: string): State;
/**
 * Add a session to the state.
 *
 * This function adds a session to the state.
 * The returned state is a new state object, and the original state is not
 * modified. You should then call the save function on the new state to update
 * the database.
 *
 * @param {State} state The state to add the session to.
 * @param {McosSession} session The session to add to the state.
 * @returns {State} The state with the session added.
 */
export declare function addSession(state: State, session: McosSession): State;
/**
 * Remove a session from the state.
 *
 * This function removes a session from the state. It also removes the socket
 * and encryption for the session.
 * The returned state is a new state object, and the original state is not
 * modified. You should then call the save function on the new state to update
 * the database.
 *
 * @param {State} state The state to remove the session from.
 * @param {string} connectionId The connection id of the session to remove.
 * @returns {State} The state with the session removed.
 */
export declare function removeSession(state: State, connectionId: string): State;
export declare function findSessionByConnectionId(state: State, connectionId: string): McosSession | undefined;
/**
 * Fetch the state from the database.
 *
 * This function fetches the state from the database.
 *
 * @returns {State} The state from the database.
 */
export declare function fetchStateFromDatabase(): State;
export {};
