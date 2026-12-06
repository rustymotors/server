import { BytableBase } from "./BytableBase.js";
import { BytableFieldTypes } from "./BytableMessage.js";
import { BytableObject } from "./types.js";
export declare class BytableData extends BytableBase implements BytableObject {
    protected name_: string;
    protected fields_: Array<BytableObject>;
    protected serializeOrder_: Array<{
        name: string;
        field: keyof typeof BytableFieldTypes;
    }>;
    constructor();
    deserialize(buffer: Buffer): void;
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
    get json(): {
        name: string;
        serializeSize: number;
        fields: Record<string, unknown>[];
    };
    setName(name: string): void;
    toString(): string;
    setSerializeOrder(serializeOrder: Array<{
        name: string;
        field: keyof typeof BytableFieldTypes;
    }>): void;
    getFieldValueByName(name: string): string | number | Buffer<ArrayBufferLike>;
    setFieldValueByName(name: string, value: string | number | Buffer): void;
    get name(): string;
    get value(): string | number;
    setValue(_value: string | number | Buffer): void;
}
