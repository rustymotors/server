export interface Serializable {
    data: Buffer;
    serialize(): Buffer;
    deserialize<T extends Serializable>(buffer: Buffer): T;
    length: number;
    toString(): string;
    asHex(): string;
}
/**
 * Base class for all serialized objects
 * Just a wrapper around a buffer
 */
export declare class BaseSerialized implements Serializable {
    protected _data: Buffer;
    constructor(data?: Buffer);
    get data(): Buffer;
    set data(data: Buffer);
    serialize(): Buffer;
    deserialize<T extends Serializable>(_buffer: Buffer): T;
    get length(): number;
    toString(): string;
    asHex(): string;
}
