export declare const BINARY_ALIGNMENT = 4;
/**
 * Converts a 16-bit number from host byte order to network byte order.
 *
 * @param {number} n - The 16-bit number to convert.
 * @returns {number} The converted 16-bit number in network byte order.
 */
export declare function htons(n: number): number;
/**
 * Converts a 32-bit number from host byte order to network byte order.
 *
 * @param {number} n - The 32-bit number to be converted.
 * @returns {number} - The converted 32-bit number in network byte order.
 */
export declare function htonl(n: number): number;
/**
 * Converts a 16-bit number from network byte order to host byte order.
 *
 * @param {number} n - The 16-bit number in network byte order.
 * @returns {number} - The 16-bit number in host byte order.
 */
export declare function ntohs(n: number): number;
/**
 * Converts a network byte order integer to host byte order.
 *
 * @param {number} n - The number in network byte order.
 * @returns {number} - The number in host byte order.
 */
export declare function ntohl(n: number): number;
/**
 * Aligns a given number to the specified alignment.
 *
 * @param {number} n - The number to be aligned.
 * @param {number} alignment - The alignment boundary.
 * @returns {number} - The aligned number.
 */
export declare function align(n: number, alignment: number): number;
/**
 * Adds padding to a buffer to align its length to the specified alignment.
 *
 * @param {Uint8Array} buffer - The buffer to which padding will be added.
 * @param {number} alignment - The alignment boundary to which the buffer length should be aligned.
 * @returns {Uint8Array} A new buffer with the original buffer's content and the added padding.
 */
export declare function addAlignementPadding(buffer: Uint8Array, alignment: number): Uint8Array;
/**
 * Verifies that the length of the buffer is aligned to the specified alignment.
 *
 * @param {Uint8Array} buffer - The buffer to verify
 * @param {number} alignment - The alignment value to check against.
 * @throws {Error} If the buffer length is not aligned to the specified alignment.
 */
export declare function verifyAlignment(buffer: Uint8Array, alignment: number): void;
export declare class BinaryMember {
    private value;
    private maxSize;
    constructor(size?: number);
    set(v: Uint8Array): void;
    get(): Uint8Array<ArrayBufferLike>;
    size(): number;
}
export declare class Uint8_t extends BinaryMember {
    constructor();
}
export declare class Uint16_t extends BinaryMember {
    constructor();
}
export declare class Uint32_t extends BinaryMember {
    constructor();
}
export declare class Uint8_tArray extends BinaryMember {
    constructor(size: number);
}
export type BinaryFieldTypes = {
    set: (value: Uint8Array) => void;
    get: () => Uint8Array;
    size: () => number;
    constructor: (size: number) => BinaryFieldTypes;
};
export type BinaryFieldsStructure = Omit<BinaryFieldTypes, "constructor"> & {
    getField: (name: string) => BinaryFieldTypes;
    setField: (name: string, value: Uint8Array) => void;
};
export declare class RawBinaryStructure implements BinaryFieldsStructure {
    protected _fields: Record<string, BinaryFieldTypes>;
    constructor(fields: Record<string, BinaryFieldTypes>);
    getField(name: string): BinaryFieldTypes;
    setField(name: string, value: Uint8Array): void;
    set(value: Uint8Array): void;
    get(): Uint8Array<ArrayBufferLike>;
    size(): number;
}
