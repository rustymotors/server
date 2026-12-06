import { BaseSerializable } from "./BaseSerializable.js";
export declare class SessionKey extends BaseSerializable {
    private key;
    private timestamp;
    private _isSet;
    constructor({ key, timestamp }: {
        key?: Buffer;
        timestamp?: number;
    });
    serialize(): Buffer;
    deserialize(data: Buffer): void;
    getByteSize(): number;
    static fromBytes(bytes: Buffer): SessionKey;
    static fromKeyString(key: string): SessionKey;
    getKey(): string;
    toString(): string;
    toHex(): string;
    toBytes(): Buffer;
    getSize(): number;
    getData(): Buffer;
    setData(): void;
    isSet(): boolean;
}
