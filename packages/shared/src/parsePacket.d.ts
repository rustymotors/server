export type PacketProtocol = "HTTP" | "NPS" | "MCOTS" | "Unknown";
export interface ParsedPacket {
    protocol: PacketProtocol;
    payload: Buffer;
    /** Present when `protocol` is "NPS". */
    nps?: {
        messageId: number;
        /** Every NPS_MESSAGE_IDS name with this value (some ids are shared). */
        names: string[];
        /** The length field from the header (it includes the 4-byte header). */
        length: number;
        body: Buffer;
    };
    /** Present when `protocol` is "MCOTS". */
    mcots?: {
        /** The little-endian u16 at offset 0; it does not count its own 2 bytes. */
        length: number;
        /** True when `length + 2` equals the buffer; false when it holds a partial or several messages. */
        complete: boolean;
    };
}
/**
 * Decode a hex string into bytes. Accepts whitespace, ":" separators and a
 * leading "0x".
 *
 * @throws Error if the text is empty, has an odd number of digits, or contains a non-hex character
 */
export declare function hexToBuffer(text: string): Buffer;
/**
 * Identify a payload as HTTP, NPS or unknown, and for NPS read the header.
 *
 * - HTTP: starts with a request method or "HTTP/1.x".
 * - NPS: the big-endian u16 at offset 2 equals the buffer length
 *   (header is [u16 BE id][u16 BE length]).
 * - MCOTS: the ASCII bytes "TOMC" at offset 2, after a little-endian u16
 *   length. A recorded buffer can hold more than one message, so a length
 *   that does not match is reported, not rejected.
 */
export declare function parsePacket(input: string | Buffer): ParsedPacket;
/** Render a parsed packet as the lines the CLI prints. */
export declare function formatParsedPacket(parsed: ParsedPacket): string[];
