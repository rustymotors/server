import { BufferSerializer } from "./BufferSerializer.js";
import type { SerializableInterface } from "./types.js";
export declare class GameMessagePayload extends BufferSerializer implements SerializableInterface {
    private isEncrypted;
    static copy(payload: GameMessagePayload): GameMessagePayload;
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): GameMessagePayload;
    isPayloadEncrypted(): boolean;
    setPayloadEncryption(encrypted: boolean): GameMessagePayload;
}
