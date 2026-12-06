import type { ServerLogger } from "rusty-motors-shared";
import type { IServerMessage } from "rusty-motors-protocol";
export interface MessageHandlerArgs {
    connectionId: string;
    packet: IServerMessage;
    log?: ServerLogger;
}
export interface MessageHandlerResult {
    connectionId: string;
    messages: IServerMessage[];
}
export interface MessageHandler {
    id: number;
    name: string;
    handler: (args: MessageHandlerArgs) => Promise<MessageHandlerResult>;
}
export declare const messageHandlers: MessageHandler[];
/**
 * Return the string representation of the numeric opcode
 *
 * @param {number} messageID
 * @return {string}
 */
export declare function _MSG_STRING(messageID: number): string;
