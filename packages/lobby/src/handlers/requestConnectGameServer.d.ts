import { type ServiceArgs, type ServiceResponse, type ISessionStore } from "rusty-motors-shared";
/**
 * Convert to zero padded hex
 *
 * @export
 * @param {Buffer} data
 * @return {string}
 */
export declare function toHex(data: Buffer): string;
/**
 * Handle a request to connect to a game server packet
 *
 * @private
 * @param {ServiceArgs} args
 * @returns {Promise<{
 *  connectionId: string,
 * messages: BytableBuffer[],
 * }>}
 */
export declare function _npsRequestGameConnectServer({ connectionId, message, log, sessionStore, }: ServiceArgs & {
    sessionStore?: ISessionStore;
}): Promise<ServiceResponse>;
