import type { NPSMessage } from './types.js';
export declare class RawMessageHeader implements NPSMessage {
    private _id;
    private _length;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get id(): number;
    set id(val: number);
    get length(): number;
    set length(val: number);
}
