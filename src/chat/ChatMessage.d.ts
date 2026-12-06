export declare class ChatMessage {
    messageId: number;
    messageLength: number;
    payload: Buffer;
    constructor(messageId: number, messageLength: number, payload: Buffer);
    static fromBuffer(buffer: Buffer): ChatMessage;
    toBuffer(): Buffer;
    toString(): string;
}
