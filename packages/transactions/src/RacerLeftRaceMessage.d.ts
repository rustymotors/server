import { MessageNodeBody } from "rusty-motors-shared";
/**
 * Inbound MC_RACER_LEFT_RACE (msgNo 235 / 0x00EB).
 *
 * Sent when the player quits the race (e.g. selects "Replay" / aborts before
 * crossing the finish line). The legacy server uses the GenericRequest shape
 * for this message — `data` carries the raceID, `data2` is unused for this
 * opcode.
 *
 * Wire layout (pack(1), fixed 10 bytes — GenericRequest):
 *   [0..1]   WORD   msgNo            (= 235)
 *   [2..5]   int32  data             raceID
 *   [6..9]   int32  data2            unused for this opcode
 *
 * Source struct: MCity/Server/MCDefs.h:632 (GenericRequest).
 * Handler:       MCity/Server/MCRaces.cpp:5236 (MCRaces_RacerLeftRace).
 */
export declare class RacerLeftRaceMessage extends MessageNodeBody {
    static readonly FIXED_SIZE = 10;
    private _msgNo;
    private _raceId;
    private _data2;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get raceId(): number;
    set raceId(val: number);
    /** Second GenericRequest field, unused for MC_RACER_LEFT_RACE. */
    get data2(): number;
    toString(): string;
}
