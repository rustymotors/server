import { BufferSerializer } from "./BufferSerializer.js";
import type { SerializableInterface } from "./types.js";
export declare class ServerMessagePayload extends BufferSerializer implements SerializableInterface {
    protected messageId: number;
    private previousMessageId;
    private isEncrypted;
    static copy(payload: ServerMessagePayload): ServerMessagePayload;
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): ServerMessagePayload;
    getMessageId(): number;
    setMessageId(messageId: number): ServerMessagePayload;
    getPreviousMessageId(): number;
    setPreviousMessageId(previousMessageId: number): ServerMessagePayload;
    isPayloadEncrypted(): boolean;
    setEncrypted(encrypted: boolean): ServerMessagePayload;
}
