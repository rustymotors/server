/**
 * Authentication Message IDs
 *
 * These message IDs are used by the authentication system which handles
 * login (port 8226) and persona management (port 8228).
 *
 * @module constants/AuthMessageIds
 */
export declare const AUTH_MESSAGE_IDS: {
    /** User login request */
    readonly USER_LOGIN: 1281;
    /** Game login / select persona */
    readonly GAME_LOGIN: 1283;
    /** Get first buddy */
    readonly GET_FIRST_BUDDY: 1291;
    /** Game logout */
    readonly GAME_LOGOUT: 1295;
    /** Get persona info */
    readonly GET_PERSONA_INFO: 1305;
    /** Get persona maps */
    readonly GET_PERSONA_MAPS: 1330;
    /** Validate persona name */
    readonly VALIDATE_PERSONA_NAME: 1331;
    /** Buddy info response */
    readonly BUDDY_INFO: 1556;
    /** Buddy list response */
    readonly BUDDY_LIST: 1544;
};
/**
 * Type representing any valid auth message ID
 */
export type AuthMessageId = (typeof AUTH_MESSAGE_IDS)[keyof typeof AUTH_MESSAGE_IDS];
