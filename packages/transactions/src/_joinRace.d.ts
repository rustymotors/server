import type { MessageHandlerArgs, MessageHandlerResult } from "./types.js";
/**
 * @param {MessageHandlerArgs} args
 * @return {Promise<MessageHandlerResult>}
 */
export declare function _joinRace({ connectionId, packet, log, }: MessageHandlerArgs): Promise<MessageHandlerResult>;
