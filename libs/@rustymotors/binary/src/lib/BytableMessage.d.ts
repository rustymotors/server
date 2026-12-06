import { Bytable } from './Bytable.js';
import { BytableBase } from './BytableBase.js';
import { BytableBuffer } from './BytableBuffer.js';
import { BytableChannelData } from './BytableChannelData.js';
import { BytableByte } from './BytableByte.js';
import { BytableContainer, BytablePString, BytableShortContainer } from './BytableContainer.js';
import { BytableCString } from './BytableCString.js';
import { BareCString } from './BareCString.js';
import { BytableBitField } from './BytableBitField.js';
import { BytableData } from './BytableData.js';
import { BytableDword } from './BytableDword.js';
import { BytableHeader } from './BytableHeader.js';
import { BytableWord } from './BytableWord.js';
import { BytableObject } from './types.js';
export declare class BytableStructure extends BytableBase implements BytableObject {
    protected fields_: Array<BytableObject>;
    protected serializeOrder_: Array<{
        name: string;
        field: keyof typeof BytableFieldTypes;
    }>;
    protected name_: string;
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
    getField(name: string): BytableObject;
    getFieldValueByName(name: string): string | number | Buffer<ArrayBufferLike>;
    setFieldValueByName(name: string, value: string | number | Buffer): void;
    get name(): string;
    get value(): string | number | Buffer;
    setValue(): void;
}
export declare const BytableFieldTypes: {
    PString: typeof BytablePString;
    Dword: typeof BytableDword;
    Container: typeof BytableContainer;
    PrefixedString2: typeof BytableShortContainer;
    Raw: typeof BytableData;
    Structure: typeof BytableStructure;
    Boolean: typeof BytableByte;
    Short: typeof BytableWord;
    Buffer: typeof BytableBuffer;
    CString: typeof BytableCString;
    BareCString: typeof BareCString;
    BitField: typeof BytableBitField;
    ChannelData: typeof BytableChannelData;
};
export declare class BytableMessage extends Bytable {
    protected header_: BytableHeader;
    protected fields_: Array<BytableObject>;
    protected serializeOrder_: Array<{
        name: string;
        field: keyof typeof BytableFieldTypes;
    }>;
    constructor(version?: 0 | 1);
    static FromRawMessage(raw: {
        serialize(): Buffer;
    }): BytableMessage;
    protected deserializeFields(buffer: Buffer): void;
    deserialize(buffer: Buffer): void;
    get header(): BytableHeader;
    get serializeSize(): number;
    protected serializeFields(): Buffer<ArrayBuffer>;
    serialize(): Buffer;
    get json(): {
        name: string;
        serializeSize: number;
        header: {
            name: string;
            id: number;
            len: number;
            version: 0 | 1;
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
    getField(name: string): BytableObject;
    getFieldValueByName(name: string): string | number | Buffer<ArrayBufferLike>;
    htonl(value: number): Buffer<ArrayBuffer>;
    coerceValue(value: string | number | Buffer): Buffer<ArrayBufferLike>;
    setFieldValueByName(name: string, value: string | number | Buffer): void;
    setVersion(version: 0 | 1): void;
    getBody(): Buffer<ArrayBuffer>;
    setBody(buffer: Buffer): void;
    get data(): Buffer;
    set data(buffer: Buffer);
    toHexString(): string;
    _doDeserialize(buf: Buffer): void;
    _doSerialize(): Buffer<ArrayBufferLike>;
}
export declare function createRawMessage(buffer?: Buffer): BytableMessage;
export declare function createGameMessage(buffer?: Buffer): BytableMessage;
