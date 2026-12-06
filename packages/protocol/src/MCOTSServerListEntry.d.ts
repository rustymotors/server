import { BufferSerializer } from "./BufferSerializer.js";
export declare class MCOTSServerListEntry extends BufferSerializer {
    mcotsId: number;
    port: number;
    ip: string;
    priority: number;
    dutyFlags: number;
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): MCOTSServerListEntry;
    toString(): string;
}
