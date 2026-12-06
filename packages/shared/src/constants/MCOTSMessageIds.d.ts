/**
 * MCOTS Protocol Message IDs (Little Endian)
 *
 * These message IDs are used by the MCOTS (Motor City Online Transaction System)
 * which handles transaction communications on port 43300.
 *
 * Note: This file contains a minimal set of IDs. Additional IDs should be
 * added as they are discovered and documented.
 *
 * @module constants/MCOTSMessageIds
 */
export declare const MCOTS_MESSAGE_IDS: {
    /** Player info request/response */
    readonly PLAYER_INFO: 122;
};
/**
 * Type representing any valid MCOTS message ID
 */
export type MCOTSMessageId = (typeof MCOTS_MESSAGE_IDS)[keyof typeof MCOTS_MESSAGE_IDS];
