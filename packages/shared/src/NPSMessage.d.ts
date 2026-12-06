import { BytableMessage } from "@rustymotors/binary";
/**
 * A NPS message is a message that matches version 1.1 of the nps protocol. It has a 12 byte header.
 * This is a compatibility wrapper around BytableMessage (version 1 = 12-byte header).
 *
 * @deprecated Use BytableMessage directly instead
 */
export declare class NPSMessage extends BytableMessage {
    constructor();
    /**
     * Get the message ID from the header
     */
    getMessageId(): number;
    /**
     * Set the message ID in the header
     */
    setMessageId(id: number): void;
    /**
     * Set the buffer (payload data)
     * @deprecated Use this.data = buffer instead
     */
    setBuffer(buffer: Buffer): void;
    /**
     * Update the header length to match header size + payload size
     */
    private updateHeaderLength;
    /**
     * Deserialize from buffer
     */
    deserialize(buffer: Buffer): NPSMessage;
    /**
     * Serialize to buffer
     */
    serialize(): Buffer;
    /**
     * @deprecated Use deserialize() instead
     */
    _doDeserialize(buffer: Buffer): NPSMessage;
    /**
     * @deprecated Use serialize() instead
     */
    _doSerialize(): Buffer;
    /**
     * Get header object (for compatibility)
     * @deprecated Use this.header directly instead
     */
    get _header(): {
        id: number;
        length: number;
        version: number;
        reserved: number;
        checksum: number;
        _size: number;
        _doDeserialize: (buffer: Buffer) => /*elided*/ any;
        _doSerialize: () => Buffer<ArrayBuffer>;
        toString: () => string;
    };
    size(): number;
    toString(): string;
}
