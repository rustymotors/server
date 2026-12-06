import { BytableBuffer } from "@rustymotors/binary";
export declare class Timestamp extends BytableBuffer {
    _year: number;
    _month: number;
    _day: number;
    _hour: number;
    _minute: number;
    _second: number;
    _fraction: number;
    constructor();
    size(): number;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
    as64BitNumber(): number;
    static now(): Timestamp;
}
