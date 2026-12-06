import type { SerializableInterface } from "./types.js";
export declare class BufferSerializer implements SerializableInterface {
    protected _data: Buffer;
    protected _assertEnoughData(data: Buffer, expected: number): void;
    /**
     * Serializes the current instance data into a Buffer.
     *
     * @returns {Buffer} The serialized data as a Buffer.
     */
    serialize(): Buffer<ArrayBufferLike>;
    /**
     * Deserializes the given buffer data and assigns it to the internal `_data` property.
     *
     * @param data - The buffer containing the serialized data.
     */
    deserialize(data: Buffer): void;
    _doDeserialize(buf: Buffer): void;
    _doSerialize(): Buffer<ArrayBufferLike>;
    /**
     * Calculates and returns the byte size of the data.
     *
     * @returns {number} The length of the data in bytes.
     */
    getByteSize(): number;
    /**
     * Converts the serialized data to a hexadecimal string.
     *
     * @returns {string} The hexadecimal representation of the serialized data.
     * If the length of the hex string is odd, a leading zero is added to make it even.
     */
    toHexString(): string;
}
