import { GameMessage } from "../messageStructs/GameMessage.js";
import type { GameSocketCallback } from "./index.js";
import type { UserStatus } from "../messageStructs/UserStatus.js";
export declare function loadPrivateKey(path: string): string;
export declare function decryptSessionKey(encryptedSessionKey: string, privateKey: string): string;
export declare function unpackUserLoginMessage(message: GameMessage): {
    sessionKey: string;
    gameId: string;
    contextToken: string;
};
export declare function processDeleteProfile(_connectionId: string, _userStatus: UserStatus, message: GameMessage, socketCallback: GameSocketCallback): Promise<void>;
