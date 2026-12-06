import { BaseServerPacket } from "./BasePacket.js";
import { ServerMessageHeader } from "./ServerMessageHeader.js";
import { ServerMessagePayload } from "./ServerMessagePayload.js";
import type { SerializableServerMessage } from "./types.js";
/**
 * @deprecated
 *
 * use {@link MessageNode} instead
 */
export declare class ServerPacket extends BaseServerPacket implements SerializableServerMessage {
    protected header: ServerMessageHeader;
    data: ServerMessagePayload;
    constructor();
    /**
     * Creates a copy of the given `ServerPacket` with the option to replace its data.
     *
     * @param originalPacket - The original `ServerPacket` to be copied.
     * @param newData - An optional `Buffer` containing new data to be deserialized into the new packet.
     *                  If not provided, the data from the original packet will be copied.
     * @returns A new `ServerPacket` instance with the same message ID and header as the original,
     *          and either the deserialized new data or a copy of the original data.
     */
    static copy(originalPacket: ServerPacket, newData?: Buffer): ServerPacket;
    getDataBuffer(): Buffer;
    setDataBuffer(data: Buffer): ServerPacket;
    /** The message length is the length of the message data, not including the id */
    getByteSize(): number;
    setSequence(sequence: number): ServerPacket;
    setLength(length: number): ServerPacket;
    setSignature(signature: string): ServerPacket;
    setPayloadEncryption(encrypted: boolean): ServerPacket;
    setPayloadCompression(compressed: boolean): ServerPacket;
    getMessageId(): number;
    setMessageId(messageId: number): ServerPacket;
    getLength(): number;
    getSequence(): number;
    isPayloadEncrypted(): boolean;
    isPayloadCompressed(): boolean;
    isValidSignature(): boolean;
    serialize(): Buffer;
    private ensureValidSignature;
    private ensureNonZeroSequence;
    deserialize(data: Buffer): ThisType<ServerPacket>;
    toString(): string;
}
