import { BytableBase } from "./BytableBase.js";
import { BytableObject } from "./types.js";
export declare class BytableServerHeader extends BytableBase implements BytableObject {
    protected messageLength_: number;
    protected messageSignature_: string;
    protected messageSequence_: number;
    protected messageFlags_: number;
    get name(): string;
    setName(_name: string): void;
    get value(): string | number | Buffer<ArrayBufferLike>;
    setValue(_value: string | number | Buffer): void;
    get json(): {
        name: string;
        len: number;
        signature: string;
        sequence: number;
        flags: number;
        serializeSize: number;
    };
    toString(): string;
    setMessageLength(messageLength: number): void;
    get messageLength(): number;
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buffer: Buffer): void;
    get sequence(): number;
    get flags(): number;
    set sequence(sequence: number);
    set flags(flags: number);
}
