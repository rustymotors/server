import { BaseSerializable } from "./BaseSerializable.js";
export declare class MiniRiffInfo extends BaseSerializable {
    riffName: string;
    riffId: number;
    population: number;
    constructor(riffName: string, riffId: number, population: number);
    serialize(): Buffer;
    getByteSize(): number;
    toString(): string;
}
export declare class MiniRiffList extends BaseSerializable {
    private riffs;
    serialize(): Buffer;
    getByteSize(): number;
    getMaxRiffs(): number;
    addRiff(riff: MiniRiffInfo): void;
    toBytes(): Buffer;
    toString(): string;
    toHex(): string;
    getSize(): number;
}
