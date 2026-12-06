import { GameMessage } from "../messageStructs/GameMessage.js";
import type { UserStatus } from "../messageStructs/UserStatus.js";
import type { ISerializable } from "../types.js";
import type { GameSocketCallback } from "./index.js";
export declare function loadPrivateKey(path: string): string;
export declare function decryptSessionKey(encryptedSessionKey: string, privateKey: string): string;
export declare function unpackUserLoginMessage(message: ISerializable): {
    sessionKey: string;
    gameId: string;
    contextToken: string;
};
/**
 * This is the initial connection to the Login server
 */
export declare function processGameLogin(_connectionId: string, userStatus: UserStatus, message: GameMessage, socketCallback: GameSocketCallback): Promise<void>;
