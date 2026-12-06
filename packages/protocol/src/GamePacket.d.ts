import { BaseServerPacket } from "./BasePacket.js";
import { GameMessageHeader } from "./GameMessageHeader.js";
import { GameMessagePayload } from "./GameMessagePayload.js";
import type { SerializableServerMessage } from "./types.js";
export declare class GamePacket extends BaseServerPacket implements SerializableServerMessage {
    protected header: GameMessageHeader;
    data: GameMessagePayload;
    constructor();
    /**
     * Creates a copy of the given `GamePacket` with the option to replace its data.
     *
     * @param originalPacket - The original `GamePacket` to be copied.
     * @param newData - An optional `Buffer` containing new data to be deserialized into the new packet.
     *                  If not provided, the data from the original packet will be copied.
     * @returns A new `GamePacket` instance with the same message ID and header as the original,
     *          and either the deserialized new data or a copy of the original data.
     */
    static copy(originalPacket: GamePacket, newData?: Buffer): GamePacket;
    getDataBuffer(): Buffer;
    getVersion(): number;
    setDataBuffer(data: Buffer): GamePacket;
    /** The message length is the length of the message data, not including the id */
    getByteSize(): number;
    setLength(length: number): GamePacket;
    setPayloadEncryption(encrypted: boolean): GamePacket;
    getMessageId(): number;
    getLength(): number;
    isPayloadEncrypted(): boolean;
    serialize(): Buffer;
    deserialize(data: Buffer): GamePacket;
    toString(): string;
    private identifyVersion;
    _doDeserialize(buf: Buffer): GamePacket;
    _doSerialize(): Buffer<ArrayBufferLike>;
}
