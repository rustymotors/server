import { BytableBase } from "./BytableBase.js";
import { BytableObject } from "./types.js";
export declare class BytableByte extends BytableBase implements BytableObject {
    protected value_: number;
    protected name_: string;
    deserialize(buffer: Buffer): void;
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
    get json(): {
        name: string;
        serializeSize: number;
        value: number;
    };
    setName(name: string): void;
    toString(): string;
    get name(): string;
    get value(): number;
    setValue(value: string | number | Buffer): void;
}
