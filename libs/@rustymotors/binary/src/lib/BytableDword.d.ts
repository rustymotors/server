import { Bytable } from "./Bytable.js";
export declare class BytableDword extends Bytable {
    private static validateBufferLength;
    get serializeSize(): number;
    deserialize(buffer: Buffer): void;
    serialize(): Buffer;
    get json(): {
        name: string;
        value: string | number | Buffer<ArrayBufferLike>;
        serializeSize: number;
    };
    toString(): string;
}
