import { ChatMessage } from "./ChatMessage.js";
export declare class ReceiveEmailMessage extends ChatMessage {
    gameUserId: number;
    mailId: number;
    headerOnly: boolean;
    static fromBuffer(buffer: Buffer): ReceiveEmailMessage;
    constructor(messageId: number, messageLength: number, payload: Buffer);
    toString(): string;
}
export declare function handleListInGameEmailsMessage(message: ChatMessage): Buffer[];
export declare function handleReceiveEmailMessage(message: ChatMessage): Buffer[];
export declare function reverseBytes(value: number): number;
