import type { ISerializable } from "../types.ts";
export declare class NPSList implements ISerializable {
    serialize(): Buffer;
    deserialize(_data: Buffer): void;
    getByteSize(): number;
    toBytes(): Buffer;
    toString(): string;
    toHex(): string;
    setData(_data: Buffer): void;
    getData(): Buffer;
    getSize(): number;
}
