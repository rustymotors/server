import { BytableBuffer } from "@rustymotors/binary";
export declare class PlayerRacingHistoryMessage extends BytableBuffer {
    _msgId: number;
    _userId: number;
    _numRaces: number;
    _expectMore: boolean;
    _raceHistoryRecords: RacingHistoryRecordEntry[];
    constructor();
    size(): number;
    addRecord(record: RacingHistoryRecordEntry): void;
    deserialize(buffer: Buffer): this;
    serialize(): Buffer;
    asString(): string;
    toString(): string;
}
export declare class RacingHistoryRecordEntry extends BytableBuffer {
    raceType: number;
    numberOfRacesEntered: number;
    numberOfRacesFinished: number;
    numberOfRacesWon: number;
    numberOfCarsWon: number;
    numberOfCarsLost: number;
    numberOfChampionshipsWon: number;
    cashWon: number;
    constructor();
    size(): number;
    serialize(): Buffer;
    deserialize(buffer: Buffer): this;
    asString(): string;
}
