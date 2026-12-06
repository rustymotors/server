import type { Serializable } from './types.js';
export declare class Short implements Serializable {
    private _value;
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get value(): number;
    set value(val: number);
}
export declare class Long implements Serializable {
    private _value;
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get value(): number;
    set value(val: number);
}
export declare class NPS_LOGICAL implements Serializable {
    private _value;
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get value(): boolean;
    set value(val: boolean);
}
export declare class Bool implements Serializable {
    private _value;
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get value(): boolean;
    set value(val: boolean);
}
export declare class CString implements Serializable {
    private _string;
    private _maxLen;
    constructor(maxLen: number);
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    toString(): string;
    get length(): number;
    set(val: string): void;
    static compare(firstCString: CString, SecondCString: CString): boolean;
}
export declare class CBlock implements Serializable {
    private _data;
    private _size;
    constructor(size: number);
    get sizeOf(): number;
    deserialize(buf: Buffer): void;
    serialize(): Buffer;
}
/**
 * Aligns a given number to the specified alignment.
 *
 * @param {number} n - The number to be aligned.
 * @param {number} alignment - The alignment boundary.
 * @returns {number} - The aligned number.
 */
export declare function align(n: number, alignment: number): number;
/**
 * Aligns the given value to the nearest multiple of 4
 *
 * @param value - The number to be aligned.
 * @returns The aligned value, which is the smallest multiple of 8 that is greater than or equal to the input value.
 */
export declare function align4(value: number): number;
/**
 * Pads the input buffer with zero bytes so that its length becomes a multiple of 4.
 *
 * @param inBuf - The input buffer to pad.
 * @returns A new buffer with zero bytes appended to make its length a multiple of 4.
 */
export declare function padBuffer(inBuf: Buffer): Buffer;
/**
 * Returns a subarray of the input buffer starting at the specified offset and of the specified length.
 * Throws an error if the input buffer does not contain enough bytes.
 *
 * @param inbuff - The input buffer to slice.
 * @param offset - The starting index from which to slice.
 * @param len - The number of bytes to include in the slice.
 * @returns A Buffer subarray containing the specified range.
 * @throws {Error} If the input buffer is not long enough to fulfill the request.
 */
export declare function sliceBuff(inbuff: Buffer, offset: number, len: number): Buffer<ArrayBuffer>;
/**
 * Sets or clears a single bit in a byte.
 *
 * @param byte - The original byte value (0-255).
 * @param bitIndex - The bit position to set or clear (0 for least significant bit, 7 for most significant).
 * @param value - If true, sets the bit; if false, clears the bit.
 * @returns The new byte value with the specified bit set or cleared.
 * @throws {Error} If byte or bitIndex is out of range.
 */
export declare function setBit(byte: number, bitIndex: number, value: boolean): number;
/**
 * Clears a single bit in a byte.
 *
 * @param byte - The original byte value (0-255).
 * @param bitIndex - The bit position to clear (0 for least significant bit, 7 for most significant).
 * @returns The new byte value with the specified bit cleared.
 * @throws {Error} If byte or bitIndex is out of range.
 */
export declare function clearBit(byte: number, bitIndex: number): number;
/**
 * Gets the value of a single bit in a byte.
 *
 * @param byte - The byte value (0-255).
 * @param bitIndex - The bit position to get (0 for least significant bit, 7 for most significant).
 * @returns True if the bit is set, false otherwise.
 * @throws {Error} If byte or bitIndex is out of range.
 */
export declare function getBit(byte: number, bitIndex: number): boolean;
/**
 * Creates a Buffer containing a single byte representing the given value.
 *
 * @param val - The number to write into the buffer. Must be in the range 0x00 to 0xFF (0 to 255).
 * @returns A Buffer containing the single byte value.
 * @throws {Error} If `val` is outside the range of a single byte.
 */
export declare function setByte(val: number): Buffer<ArrayBuffer>;
/**
 * Checks if a given number fits within 1 byte (0x00 to 0xFF).
 * Throws an error if the value is outside this range.
 *
 * @param val - The number to check.
 * @throws {Error} If the value does not fit in 1 byte.
 */
export declare function checkSize1(val: number): void;
/**
 * Checks whether a given number fits within 2 bytes (unsigned 16-bit integer).
 * Throws an error if the value is less than 0x00 or greater than 0xFFFF.
 *
 * @param val - The number to check.
 * @throws {Error} If the value does not fit in 2 bytes.
 */
export declare function checkSize2(val: number): void;
/**
 * Checks whether the given number fits within 4 bytes (unsigned 32-bit integer).
 * Throws an error if the value is less than 0x00 or greater than 0xFFFFFFFF.
 *
 * @param val - The number to check.
 * @throws {Error} If the value does not fit in 4 bytes.
 */
export declare function checkSize4(val: number): void;
export declare function doesBufferFit(buf: Buffer, maxSize: number): void;
export declare function checkMinLength(buf: Buffer, minSize: number): void;
export declare function areBothObjectsAnInstanceOf(desiredType: any, firstObject: any, secondObject: any): boolean;
export declare function shouldDeepDiff(obj: any): boolean;
export declare function diffObj(before: any, after: any): {
    isDataDiff: boolean;
    diffs: any[];
};
