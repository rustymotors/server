import { BytableBase } from './BytableBase.js';
import { BytableObject } from './types.js';
export declare class BytableCString extends BytableBase implements BytableObject {
    private value_;
    private nullTerminated;
    private length;
    private name_;
    /**
     * Set the value of the container.
     * @param value - The value to set.
     * @returns void
     */
    setValue(value: string | number | Buffer): void;
    getValue(): string | number | Buffer<ArrayBufferLike>;
    setNullTerminated(_nullTerminated: boolean): void;
    getNullTerminated(): boolean;
    /**
     * Set the length of the container.
     * @param length - The length of the container.
     * @returns void
     * @throws Error if the container is set to null terminated
     */
    setLength(length: number): void;
    getLength(): number;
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
    setName(name: string): void;
    get name(): string;
    get value(): string | number | Buffer<ArrayBufferLike>;
    toString(): string;
}
