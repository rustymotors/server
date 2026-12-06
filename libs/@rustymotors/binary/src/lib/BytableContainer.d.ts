import { BytableBase } from './BytableBase.js';
import { BytableObject } from './types.js';
declare abstract class BytableContainerBase extends BytableBase implements BytableObject {
    protected value_: string | number | Buffer;
    protected nullTerminated: boolean;
    protected length: number;
    protected name_: string;
    abstract get json(): Record<string, unknown>;
    abstract get serializeSize(): number;
    abstract serialize(): Buffer;
    abstract deserialize(buffer: Buffer): void;
    setValue(value: string | number | Buffer): void;
    getValue(): string | number | Buffer;
    setNullTerminated(nullTerminated: boolean): void;
    getNullTerminated(): boolean;
    /**
     * Set the length of the container.
     * @param length - The length of the container.
     * @returns void
     * @throws Error if the container is set to null terminated
     */
    setLength(length: number): void;
    getLength(): number;
    setName(name: string): void;
    get name(): string;
    get value(): string | number | Buffer;
    toString(): string;
}
/**
 * Represents a container for serializing and deserializing short binary data with optional null-termination.
 *
 * This class extends `BytableContainerBase` and provides methods to serialize its value either with a length-prefixed
 * format (2 bytes for length) or as a null-terminated string. It also supports deserialization from a buffer and exposes
 * a JSON representation of its state.
 *
 * @remarks
 * - If `nullTerminated` is `true`, the serialized format ends with a null byte (`0x00`).
 * - If `nullTerminated` is `false`, the serialized format is prefixed with a 2-byte big-endian length.
 *
 * @property {string} name_ - The name of the container.
 * @property {string} value_ - The value stored in the container.
 * @property {number} length - The length of the value.
 * @property {boolean} nullTerminated - Indicates if the value is null-terminated.
 * @property {number} serializeSize - The size of the serialized buffer.
 *
 * @method serialize - Serializes the container to a Buffer.
 * @method deserialize - Deserializes the container from a Buffer.
 * @method json - Returns a JSON representation of the container.
 */
export declare class BytableShortContainer extends BytableContainerBase {
    get serializeSize(): number;
    /**
     * Serialize the container.
     * @returns Buffer - The serialized container.
     */
    serialize(): Buffer<ArrayBuffer>;
    /**
     * Deserialize the container.
     * @param buffer - The buffer to deserialize.
     * @returns void
     */
    deserialize(buffer: Buffer): void;
    get json(): {
        name: string;
        value: string | number | Buffer<ArrayBufferLike>;
        length: number;
        nullTerminated: boolean;
        serializeSize: number;
    };
}
/**
 * Represents a container for serializing and deserializing values with optional null-termination.
 * Extends {@link BytableContainerBase}.
 *
 * @remarks
 * - If `nullTerminated` is `true`, the serialized buffer ends with a null byte (`\0`).
 * - If `nullTerminated` is `false`, the serialized buffer is prefixed with a 4-byte length.
 *
 * @property {number} serializeSize - The size of the serialized container in bytes.
 * @property {object} json - A JSON representation of the container's state.
 *
 * @method serialize Serializes the container's value into a buffer.
 * @method deserialize Deserializes a buffer into the container's value.
 */
export declare class BytableContainer extends BytableContainerBase {
    get serializeSize(): number;
    /**
     * Serialize the container.
     * @returns Buffer - The serialized container.
     */
    serialize(): Buffer<ArrayBuffer>;
    /**
     * Deserialize the container.
     * @param buffer - The buffer to deserialize.
     * @returns void
     */
    deserialize(buffer: Buffer): void;
    get json(): {
        value: string | number | Buffer<ArrayBufferLike>;
        length: number;
        nullTerminated: boolean;
        serializeSize: number;
    };
}
/**
 * NPS_Pack 'p'-format string: 4-byte BE prefix (strlen+1, null-inclusive),
 * then the string bytes, then a null terminator.
 *
 * Stores the value as a clean Buffer (no null). The null is added on serialize
 * and stripped on deserialize, matching NPS_Pack::pack / NPS_Pack::unpack.
 */
export declare class BytablePString extends BytableContainer {
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buffer: Buffer): void;
}
export {};
