/**
 * NPS Protocol Message IDs (Big Endian)
 *
 * These message IDs are used by the NPS (Network Protocol System) which handles
 * lobby, login, and persona communications on ports 7003, 8226, and 8228.
 *
 * @module constants/NPSMessageIds
 */
export declare const NPS_MESSAGE_IDS: {
    /** User login request */
    readonly USER_LOGIN: 256;
    /** Open communication channel */
    readonly OPEN_COMM_CHANNEL: 262;
    /** UDP status update */
    readonly UDP_STATUS: 293;
    /** Tracking/keepalive ping */
    readonly TRACKING_PING: 535;
    /** Encrypted command wrapper */
    readonly ENCRYPTED_COMMAND: 4353;
    /** Get list of users in channel */
    readonly GET_USER_LIST: 257;
    /** Set current user's data */
    readonly SET_MY_USER_DATA: 259;
    /** Close communication channel */
    readonly CLOSE_COMM_CHANNEL: 261;
    /** Start a game server */
    readonly START_GAME_SERVER: 266;
    /** Get server information */
    readonly GET_SERVER_INFO: 268;
    /** Set communication channel flags */
    readonly SET_COMM_FLAGS: 269;
    /** Get ready list */
    readonly GET_READY_LIST: 270;
    /** Set channel data (256-byte ChannelData blob for a comm channel) */
    readonly SET_CHANNEL_DATA: 275;
    /** Get mini user list */
    readonly GET_MINI_USER_LIST: 296;
    /** Send riff list */
    readonly SEND_RIFF_LIST: 770;
    /** Send game servers list */
    readonly SEND_GAME_SERVERS_LIST: 777;
    /** Send mini riff list */
    readonly SEND_MINI_RIFF_LIST: 780;
    /**
     * Send blob to one specified buddy user.
     *
     * Wire layout (verified, see NpsRelaySingleMessage):
     *   [u16 BE opcode][u16 BE totalLength]
     *   [u32 BE commId][u32 BE senderUserId][u32 BE recipientUserId]
     *   [opaque blob]
     */
    readonly SEND_BUDDY_LONG: 147;
    /**
     * Send blob to one specified user (direct message).
     *
     * Wire layout: same SINGLE-family envelope as SEND_BUDDY_LONG above.
     */
    readonly SEND_SINGLE_LONG: 149;
    /**
     * Send blob to every channel member EXCEPT one specified user.
     * Typically used by the client to broadcast race/game state to all
     * other racers in the channel (excluding self).
     *
     * Wire layout: same SINGLE-family envelope as SEND_BUDDY_LONG above,
     * but the filter user is *excluded* rather than the sole recipient.
     */
    readonly SEND_NOT_SINGLE_LONG: 151;
    /** Channel granted response */
    readonly CHANNEL_GRANTED: 532;
    /** User joined channel notification */
    readonly USER_JOINED_CHANNEL: 524;
    /** OK to login response */
    readonly OK_TO_LOGIN: 560;
};
/**
 * Type representing any valid NPS message ID
 */
export type NPSMessageId = (typeof NPS_MESSAGE_IDS)[keyof typeof NPS_MESSAGE_IDS];
