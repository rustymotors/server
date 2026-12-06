import { BufferSerializer } from "./BufferSerializer.js";
export declare class SqlTimeStamp extends BufferSerializer {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
    microsecond: number;
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): SqlTimeStamp;
    getTimestamp(): number;
    setTimestamp(timestamp: number): SqlTimeStamp;
    toString(): string;
}
