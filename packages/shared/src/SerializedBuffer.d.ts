import { BaseSerialized } from "./BaseSerialized.js";
import type { Serializable } from "./BaseSerialized.js";
/**
 * A serialized buffer, prefixed with its 2-byte length.
 */
export declare class SerializedBuffer extends BaseSerialized {
    serialize(): Buffer<ArrayBuffer>;
    deserialize<T extends Serializable>(buffer: Buffer): T;
}
