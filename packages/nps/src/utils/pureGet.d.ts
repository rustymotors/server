/**
 * Retrieves a word from a buffer at the specified offset.
 *
 * @param bytes - The buffer containing the word.
 * @param offset - The offset at which to retrieve the word.
 * @param isLE - Indicates whether the word is in little-endian format.
 * @returns The word retrieved from the buffer.
 */
export declare function getWord(bytes: Buffer, offset: number, isLE: boolean): number;
/**
 * Retrieves a dword from the given buffer at the specified offset.
 *
 * @param bytes - The buffer containing the dword.
 * @param offset - The offset at which the dword is located.
 * @param isLE - Indicates whether the buffer is in little-endian format.
 * @returns The retrieved dword.
 */
export declare function getDWord(bytes: Buffer, offset: number, isLE: boolean): number;
/**
 * Get the first n bytes of a buffer.
 * If the buffer is shorter than n bytes, return the whole buffer
 */
export declare function getNBytes(bytes: Buffer, n: number): Buffer;
/**
 * Converts a buffer of bytes to a hexadecimal string representation.
 * If the number of hex characters is odd, a leading zero is added.
 *
 * @param bytes - The buffer of bytes to convert.
 * @returns The hexadecimal string representation of the buffer.
 */
export declare function getAsHex(bytes: Buffer): string;
/**
 * Retrieves a string from a buffer based on the given offset and length.
 *
 * @param bytes - The buffer containing the string.
 * @param offset - The starting position of the string in the buffer.
 * @param isLE - A boolean indicating whether the buffer is in little-endian format.
 * @returns The extracted string.
 */
export declare function getLenString(bytes: Buffer, offset: number, isLE: boolean): string;
/**
 * Retrieves a blob from a buffer based on the given offset and length.
 *
 * @param bytes - The buffer containing the blob.
 * @param offset - The starting offset of the blob in the buffer.
 * @param isLE - A boolean indicating whether the buffer is in little-endian format.
 * @returns The extracted blob as a new buffer.
 */
export declare function getLenBlob(bytes: Buffer, offset: number, isLE: boolean): Buffer;
/**
 * Retrieves a 2-byte boolean value from the specified buffer at the given offset.
 *
 * @param bytes - The buffer containing the boolean value.
 * @param offset - The offset at which the boolean value is located in the buffer.
 * @returns The boolean value retrieved from the buffer.
 */
export declare function getShortBool(bytes: Buffer, offset: number): boolean;
