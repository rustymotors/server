import { BytableMessage } from "@rustymotors/binary";
/**
 * A legacy message is an older nps message type. It has a 4 byte header.
 * This is a compatibility wrapper around BytableMessage (version 0 = 4-byte header).
 *
 * @deprecated Use BytableMessage directly instead
 */
export declare class LegacyMessage extends BytableMessage {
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
    deserialize(buffer: Buffer): this;
    /**
     * Serialize to buffer
     */
    serialize(): Buffer;
    /**
     * @deprecated Use deserialize() instead
     */
    _doDeserialize(buffer: Buffer): this;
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
        _size: number;
        _doDeserialize: (buffer: Buffer) => /*elided*/ any;
        _doSerialize: () => Buffer<ArrayBuffer>;
        toString: () => string;
    };
    asJSON(): {
        header: {
            id: number;
            length: number;
        };
        data: string;
    };
    toString(): string;
    toHexString(): string;
}
