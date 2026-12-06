import type { IServerMessage } from "rusty-motors-protocol";
import type { ServerLogger } from "rusty-motors-shared";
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
export declare function _MSG_STRING(messageID: number): string;
