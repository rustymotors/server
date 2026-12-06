/**
 * Splits a buffer into packets using a specified separator buffer.
 *
 * Searches for the separator starting from the third byte of {@link data}.
 * If no separator is found, returns the entire buffer as a single packet.
 * Each packet starts 3 bytes before the separator and ends 3 bytes before the next separator.
 *
 * @param data - The buffer to split into packets.
 * @param separator - The buffer used as the separator between packets.
 * @returns An array of buffer packets split by the separator. Each packet stars 3 bytes before the separator and ends 3 bytes before the next separator.
 *
 * @throws {Error} If the separator is found at the end of the buffer
 * @throws {Error} If multiple consecutive separators are found
 * @throws {Error} If the separator is not found at the start or end of the buffer
 * @throws {Error} If the separator is longer than one character
 */
export declare function splitPackets(data: Buffer, separator: Buffer): Buffer[];
