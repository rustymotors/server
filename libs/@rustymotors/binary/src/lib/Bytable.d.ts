import { BytableBase } from "./BytableBase.js";
import { BytableObject } from "./types.js";
export declare class Bytable extends BytableBase implements BytableObject {
    protected name_: string;
    protected value_: string | number | Buffer;
    protected deserializeFields(buffer: Buffer): void;
    deserialize(buffer: Buffer): void;
    protected serializeFields(): Buffer;
    serialize(): Buffer;
    get json(): {
        name: string;
        serializeSize: number;
    };
    get serializeSize(): number;
    setName(name: string): void;
    get name(): string;
    get value(): string | number | Buffer<ArrayBufferLike>;
    setValue(value: string | number | Buffer): void;
    toString(): string;
}
export declare function validateBuffer(buf: DataView<ArrayBufferLike> | ArrayBufferLike | Buffer, direction: string): void;
