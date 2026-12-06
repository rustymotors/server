import { Bytable } from "./Bytable.js";
import { BytableFieldTypes } from "./BytableMessage.js";
import { BytableServerHeader } from "./BytableServerHeader.js";
import { BytableObject } from "./types.js";
export declare class BytableServerMessage extends Bytable {
    protected header_: BytableServerHeader;
    protected fields_: Array<BytableObject>;
    protected serializeOrder_: Array<{
        name: string;
        field: keyof typeof BytableFieldTypes;
    }>;
    constructor();
    protected deserializeFields(buffer: Buffer): void;
    deserialize(buffer: Buffer): void;
    get header(): BytableServerHeader;
    get serializeSize(): number;
    protected serializeFields(): Buffer<ArrayBuffer>;
    serialize(): Buffer<ArrayBuffer>;
    get json(): {
        name: string;
        serializeSize: number;
        header: {
            name: string;
            len: number;
            signature: string;
            sequence: number;
            flags: number;
            serializeSize: number;
        };
        fields: Record<string, unknown>[];
    };
    setName(name: string): void;
    toString(): string;
    setSerializeOrder(serializeOrder: Array<{
        name: string;
        field: keyof typeof BytableFieldTypes;
    }>): void;
    get sequenceNumber(): number;
    setSequenceNumber(sequence: number): void;
    get flags(): number;
    setFlags(flags: number): void;
    getFieldValueByName(name: string): string | number | Buffer<ArrayBufferLike>;
    setFieldValueByName(name: string, value: string | number | Buffer): void;
    getBody(): Buffer<ArrayBuffer>;
    setBody(buffer: Buffer): void;
    get data(): Buffer;
    set data(buffer: Buffer);
    toHexString(): string;
}
