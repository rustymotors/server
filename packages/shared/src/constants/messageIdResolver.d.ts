/**
 * Resolve a numeric message ID to a human-readable string.
 *
 * @example
 * resolveMessageId(0x0217) // "0x0217/TRACKING_PING"
 * resolveMessageId(0x0501) // "0x0501/USER_LOGIN"
 * resolveMessageId(0x9999) // "0x9999/unknown"
 */
export declare function resolveMessageId(id: number): string;
