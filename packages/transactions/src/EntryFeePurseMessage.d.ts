import { BytableBuffer } from "@rustymotors/binary";
/**
 * A message listing the entry fees and purses for each entry fee
 * This is the body of a MessageNode
 */
export declare class EntryFeePurseMessage extends BytableBuffer {
    _msgNo: number;
    _numberOfPurseEntries: number;
    _shouldExpectMoreMessages: boolean;
    _purseEntries: PurseEntry[];
    constructor();
    size(): number;
    /**
     * Add a lobby to the list
     * @param {PurseEntry} lobby
     */
    addEntry(purseEntry: PurseEntry): void;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
export declare class PurseEntry extends BytableBuffer {
    _entryFee: number;
    _purse: number;
    constructor();
    size(): number;
    /**
     * Deserialize the data
     *
     * @param {Buffer} data
     */
    deserialize(data: Buffer): this;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
