import type { ISerializable } from "../types.js";
export declare class BaseSerializable implements ISerializable {
    serialize(): Buffer;
    deserialize(_data: Buffer): void;
    getByteSize(): number;
    toString(): string;
}
