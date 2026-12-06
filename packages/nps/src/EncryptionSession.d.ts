import { type Cipher, type Decipher } from "node:crypto";
export type EncryptionSession = {
    connectionId: string;
    customerId: number;
    sessionKey: string;
    gameCipher: Cipher;
    gameDecipher: Decipher;
};
export declare const encryptionSessions: Map<string, EncryptionSession>;
export declare function setEncryptionSession(encryptionSession: EncryptionSession): void;
export declare function getEncryptionSession(connectionId: string): EncryptionSession | undefined;
export declare function deleteEncryptionSession(connectionId: string): void;
export declare function newEncryptionSession({ connectionId, customerId, sessionKey, }: {
    connectionId: string;
    customerId: number;
    sessionKey: string;
}): EncryptionSession;
