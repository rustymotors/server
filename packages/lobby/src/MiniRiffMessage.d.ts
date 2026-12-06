import { LegacyMessage, SerializedBuffer } from "rusty-motors-shared";
export declare class MiniRiffMessage extends LegacyMessage {
    private _riffList;
    constructor();
    size(): number;
    /** @param {MiniRiffInfo} riff */
    addRiff(riff: MiniRiffInfo): void;
    /**
     * @returns {Buffer}
     */
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
export declare class MiniRiffInfo extends SerializedBuffer {
    private _riffName;
    private _riffId;
    private _riffPopulation;
    constructor();
    size(): number;
    /**
     * @returns {Buffer}
     */
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
