import { BytableObject } from "./types.js";
export { BytableChannelData } from "./BytableChannelData.js";
export declare class BytableBuffer implements BytableObject {
    protected name_: string;
    protected value_: Buffer;
    deserialize(buffer: Buffer): void;
    get serializeSize(): number;
    serialize(): Buffer<ArrayBufferLike>;
    get json(): {
        name: string;
        serializeSize: number;
        value: string;
    };
    setName(name: string): void;
    get name(): string;
    get value(): Buffer<ArrayBufferLike>;
    setValue(value: Buffer): void;
    getUint16(offset: number, _littleEndian: boolean): number;
    getUint32(offset: number, _littleEndian: boolean): number;
    toHexString(): string;
}
