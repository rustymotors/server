import { ChatMessage } from "./ChatMessage.js";
export declare class InGameEmailMessage extends ChatMessage {
    mailId: number;
    senderId: number;
    senderName: string;
    title: string;
    sendTime: number;
    expireTime: number;
    isUnread: boolean;
    body: string;
    /**
     * Constructs an instance of InGameEmailMessage.
     *
     * @param mailId - The unique identifier for the email.
     * @param senderId - The unique identifier for the sender.
     * @param senderName - The name of the sender.
     * @param title - The title of the email.
     * @param sendTime - The timestamp when the email was sent.
     * @param expireTime - The timestamp when the email will expire.
     * @param isUnread - A boolean indicating if the email is unread.
     * @param body - The body content of the email.
     */
    constructor({ mailId, senderId, senderName, title, sendTime, expireTime, isUnread, body, }: {
        mailId: number;
        senderId: number;
        senderName: string;
        title: string;
        sendTime: number;
        expireTime: number;
        isUnread: boolean;
        body: string;
    });
    updateMessageLength(): void;
    toBuffer(): Buffer;
    toString(): string;
}
