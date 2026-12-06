import { Bytable } from "./Bytable.js";
export declare class BytableHeader extends Bytable {
    protected messageId_: number;
    protected messageLength_: number;
    protected messageVersion_: 0 | 1;
    protected reserved_: number;
    protected checksum_: number;
    protected data_: Buffer;
    get json(): {
        name: string;
        id: number;
        len: number;
        version: 0 | 1;
        serializeSize: number;
    };
    toString(): string;
    setId(messageId: number): void;
    setMessageLength(messageLength: number): void;
    setMessageVersion(messageVersion: 0 | 1): void;
    setReserved(reserved: number): void;
    setChecksum(checksum: number): void;
    get id(): number;
    /** @deprecated Use `id` instead. */
    get messageId(): number;
    get messageLength(): number;
    get messageVersion(): 0 | 1;
    get reserved(): number;
    get checksum(): number;
    get serializeSize(): 4 | 12;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buffer: Buffer): void;
}
