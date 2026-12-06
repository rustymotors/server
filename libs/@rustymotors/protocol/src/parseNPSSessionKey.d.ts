/**
 * Parses a buffer to extract the NPS session key and its expiration time.
 *
 * @param buffer - The buffer containing the session key data.
 * @returns An object containing the session key length, session key (in hex format), and expiration time.
 */
export declare function parseNPSSessionKey(buffer: Buffer): {
    sessionKeyLength: number;
    sessionKey: string;
    expires: number;
};
