import { SessionKey } from "./SessionKey.js";
import { UserAction } from "./UserAction.js";
import { BaseSerializable } from "./BaseSerializable.js";
export declare class UserStatus extends BaseSerializable {
    private _sessionId;
    private _remoteIp;
    private _machineId;
    private customerId;
    private personaId;
    private isCacheHit;
    readonly ban: UserAction;
    readonly gag: UserAction;
    private sessionKey;
    constructor({ customerId, personaId, sessionKey, }: {
        customerId: number;
        personaId?: number;
        sessionKey?: SessionKey;
    });
    serialize(): Buffer;
    getByteSize(): number;
    getSessionId(): string;
    getRemoteIp(): string;
    setRemoteIp(value: string): void;
    getMachineId(): string;
    setMachineId(value: string): void;
    static new(): UserStatus;
    static fromBytes(bytes: Buffer): UserStatus;
    toBytes(): Buffer;
    getSize(): number;
    getCustomerId(): number;
    setCustomerId(customerId: number): void;
    getPersonaId(): number;
    setPersonaId(personaId: number): void;
    getSessionKey(): SessionKey;
    setSessionKey(sessionKey: SessionKey): void;
    toString(): string;
    toHex(): string;
}
