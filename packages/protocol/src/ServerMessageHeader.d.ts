import { BufferSerializer } from "./BufferSerializer.js";
import type { SerializableInterface } from "./types.js";
/**
 * Represents the header of a server message.
 * The header contains the length of the message data,
 * the signature of the message,
 *
 * This is a little-endian structure.
 */
export declare class ServerMessageHeader extends BufferSerializer implements SerializableInterface {
    private length;
    private signature;
    private sequence;
    private flags;
    constructor();
    static copy(header: ServerMessageHeader): ServerMessageHeader;
    getDataOffset(): number;
    getByteSize(): number;
    getLength(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): ServerMessageHeader;
    isValidSignature(): boolean;
    isPayloadEncrypted(): boolean;
    isPayloadCompressed(): boolean;
    setPayloadEncryption(encrypted: boolean): ServerMessageHeader;
    setPayloadCompression(encrypted: boolean): ServerMessageHeader;
    toString(): string;
    toHexString(): string;
    getSequence(): number;
    setSequence(sequence: number): ServerMessageHeader;
    setLength(length: number): ServerMessageHeader;
    setSignature(signature: string): ServerMessageHeader;
}
