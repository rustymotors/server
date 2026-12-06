import { Bytable } from "./Bytable.js";
export declare class BytableWord extends Bytable {
    private static validateBufferLength;
    deserialize(buffer: Buffer): void;
    get json(): {
        name: string;
        value: number;
        valueString: string;
        serializeSize: number;
    };
    toString(): string;
    get serializeSize(): number;
}
