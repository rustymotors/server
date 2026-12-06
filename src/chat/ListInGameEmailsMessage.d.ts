import { ChatMessage } from "./ChatMessage.js";
export declare class ListInGameEmailsMessage extends ChatMessage {
    userId: number;
    lastEmailId: number;
    constructor(messageId: number, messageLength: number, payload: Buffer);
    static fromBuffer(buffer: Buffer): ListInGameEmailsMessage;
    toString(): string;
}
