import { MessageHeader } from "./MessageHeader.js";
import { BytableBuffer } from "@rustymotors/binary";
export declare class MessageBufferOld extends BytableBuffer {
    _header: MessageHeader;
    _buffer: Buffer;
    constructor();
    /**
     * @param {number} id - The ID of the message
     * @param {Buffer} buffer - The buffer to deserialize
     * @returns {MessageBufferOld}
     */
    static createGameMessage(id: number, buffer: Buffer): MessageBufferOld;
    get messageId(): number;
    get messageLength(): number;
    get data(): Buffer<ArrayBufferLike>;
    set data(buffer: Buffer<ArrayBufferLike>);
    /**
     * @param {Buffer} buffer
     */
    set buffer(buffer: Buffer);
    /** @param {Buffer} buffer */
    setBuffer(buffer: Buffer): Buffer<ArrayBufferLike>;
    get buffer(): Buffer;
    serializeSizeOf(): number;
    /**
     * @param {Buffer} buffer
     * @returns {MessageBufferOld}
     */
    deserialize(buffer: Buffer): this;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
    asJSON(): {
        header: MessageHeader;
        buffer: string;
    };
}
