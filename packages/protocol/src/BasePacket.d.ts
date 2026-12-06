import { BufferSerializer } from "./BufferSerializer.js";
import type { SerializableInterface, SerializableServerMessage } from "./types.js";
export declare class BaseServerPacket extends BufferSerializer implements SerializableServerMessage {
    connectionId: string;
    messageId: number;
    sequence: number;
    messageSource: string;
    protected _data: Buffer;
    protected header: SerializableInterface;
    constructor({ connectionId, messageId, sequence, messageSource, }: {
        connectionId?: string;
        messageId?: number;
        sequence?: number;
        messageSource?: string;
    });
    toString(): string;
    serialize(): Buffer;
    deserialize(data: Buffer): void;
    getByteSize(): number;
    getDataBuffer(): Buffer;
    setDataBuffer(data: Buffer): void;
}
