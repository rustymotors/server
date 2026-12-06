import { MessageNodeBody } from "rusty-motors-shared";
/**
 * Inbound MC_IN_RACE_DAMAGE_UPDATE (msgNo 240 / 0x00F0).
 *
 * Periodic in-race telemetry: the client reports current damage levels for
 * up to 47 parts on the local racer's car. Server-side, the original handler
 * upserts damage on each part and invalidates the affected vehicle's car-info
 * cache.
 *
 * Wire layout (pack(1), fixed 243 bytes):
 *   [0..1]      WORD   msgNo                  (= 240)
 *   [2..5]      DWORD  raceID
 *   [6..7]      WORD   noParts                (<= 47, MC_PART_DAMAGE_SET_LENGTH)
 *   [8..195]    DWORD  partID[47]             (only first noParts entries are valid)
 *   [196..242]  BYTE   damagePercent[47]      (only first noParts entries are valid)
 *
 * Source struct: MCity/Server/MCDefs.h:1545 (DamagedPartsMsg).
 * Handler:       MCity/Server/MCParts.cpp:545 (InRaceDamageUpdate).
 */
export declare class DamagedPartsMessage extends MessageNodeBody {
    static readonly MAX_PARTS = 47;
    static readonly PART_IDS_OFFSET = 8;
    static readonly DAMAGE_PERCENTS_OFFSET = 196;
    static readonly FIXED_SIZE = 243;
    private _msgNo;
    private _raceId;
    private _noParts;
    private _partIds;
    private _damagePercents;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get raceId(): number;
    set raceId(val: number);
    /** Number of valid entries in partIds/damagePercents. <= MAX_PARTS. */
    get noParts(): number;
    /** Returns the first `noParts` (partId, damagePercent) entries. */
    getValidParts(): {
        partId: number;
        damagePercent: number;
    }[];
    setParts(entries: ReadonlyArray<{
        partId: number;
        damagePercent: number;
    }>): void;
    toString(): string;
}
