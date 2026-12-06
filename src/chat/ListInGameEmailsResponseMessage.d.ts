import { ChatMessage } from "./ChatMessage.js";
export declare class ListInGameEmailsResponseMessage extends ChatMessage {
    totalEmails: number;
    firstEmailId: number;
    constructor(numberOfEmails: number, firstEmailId: number);
    toBuffer(): Buffer;
    toString(): string;
}
