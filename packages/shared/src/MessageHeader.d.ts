import { BytableBuffer } from "@rustymotors/binary";
export declare class MessageHeader extends BytableBuffer {
    _size: number;
    _messageId: number;
    _messageLength: number;
    constructor();
    get messageId(): number;
    get messageLength(): number;
    serializeSizeOf(): number;
    size(): number;
    get id(): number;
    get length(): number;
    /**
     * @param {Buffer} buffer
     * @returns {MessageHeader}
     */
    deserialize(buffer: Buffer): this;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
