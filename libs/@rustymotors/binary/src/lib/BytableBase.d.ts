export declare class BytableBase {
    protected buffer: DataView;
    protected getUint16(this: BytableBase, offset: number, littleEndian?: boolean): number;
    protected getUint32(this: BytableBase, offset: number, littleEndian?: boolean): number;
    toString(this: BytableBase): void;
    deserialize(this: BytableBase, _buffer: Buffer): void;
    serialize(this: BytableBase): void;
    /**
     * Validate the value of the container.
     * @param value - The value to validate.
     * @returns void
     * @throws Error if the value is NaN or an empty buffer
     */
    protected validateValue(value: string | number | Buffer): void;
    /**
     * Get the byte length of the value.
     * @param value - The value to get the byte length of.
     * @returns The byte length of the value.
     */
    protected getByteLength(value: string | number | Buffer): number;
    protected toBuffer(value: string | number | Buffer): Buffer<ArrayBufferLike>;
    protected align8(value: number): number;
    get serializeSize(): number;
}
/**
 * Coerces a given value to a Buffer.
 *
 * This function takes a value of type string, number, or Buffer and converts it to a Buffer.
 * - If the value is a string, it creates a Buffer from the string.
 * - If the value is a number, it creates a 4-byte Buffer and writes the number as a 32-bit unsigned integer in little-endian format.
 * - If the value is already a Buffer, it returns the value as is.
 *
 * @param value - The value to be coerced to a Buffer. It can be a string, number, or Buffer.
 * @returns The coerced Buffer.
 */
export declare function coerceValueToBuffer(value: string | number | Buffer<ArrayBufferLike>): Buffer<ArrayBufferLike>;
