import { BufferSerializer } from "./BufferSerializer.js";
import type { SerializableInterface } from "./types.js";
/**
 * Represents the header of a game message.
 * The header contains the message ID, the length of the message data,
 * and the version of the message.
 *
 * This is a big-endian structure.
 */
export declare class GameMessageHeader extends BufferSerializer implements SerializableInterface {
    private id;
    private length;
    private version;
    private shouldEncryptPayload;
    constructor();
    static copy(header: GameMessageHeader): GameMessageHeader;
    getByteSize(): number;
    getVersion(): number;
    getId(): number;
    getLength(): number;
    setVersion(version: 0 | 257): void;
    setId(id: number): void;
    setLength(length: number): void;
    private serializeV0;
    private serializeV1;
    serialize(): Buffer;
    private deserializeV0;
    private assertV1Checksum;
    private deserializeV1;
    deserialize(data: Buffer): void;
    /**
     * Sets the encryption status for the payload.
     *
     * @param encrypted - A boolean indicating whether the payload should be encrypted (true) or not (false).
     */
    setPayloadEncryption(encrypted: boolean): void;
    /**
     * Determines if the payload should be encrypted.
     *
     * @returns {boolean} True if the payload should be encrypted, otherwise false.
     */
    isPayloadEncrypted(): boolean;
    toString(): string;
}
