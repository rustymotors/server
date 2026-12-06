/**
 * Serializes a raw string without length prefix
 * @param {string} string
 * @param {Buffer} targetBuffer
 * @param {number} offset
 * @param {number} length
 * @returns {number}
 */
export declare function serializeStringRaw(string: string, targetBuffer: Buffer, offset: number, length?: number): number;
