import { BytableObject } from './types.js';
export declare class BareCString implements BytableObject {
    private _string;
    private _fixedLen;
    private _name;
    constructor(fixedLen?: number);
    get sizeOf(): number;
    get serializeSize(): number;
    get name(): string;
    setName(name: string): void;
    get value(): Buffer;
    setValue(value: string | number | Buffer): void;
    get json(): Record<string, unknown>;
    set(val: string): void;
    serialize(): Buffer;
    deserialize(buf: Buffer): void;
    toString(): string;
}
