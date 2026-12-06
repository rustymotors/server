import { MessageNodeBody } from "rusty-motors-shared";
/**
 * Inbound MC_REPORT_POST_RACE_DAMAGE (msgNo 241 / 0x00F1).
 *
 * Sent at end of race to commit the final per-part damage *and* wear values
 * to the database. The wear and damagePercent are packed into a single
 * DWORD per part (top byte = damage%, low 24 bits = wear).
 *
 * Wire layout (pack(1), variable: 8-byte header + 8 * noParts):
 *   [0..1]    WORD   msgNo            (= 241)
 *   [2..5]    DWORD  raceID
 *   [6..7]    WORD   noParts
 *   [8..]     PackedDamageAndWear damageWearList[noParts]
 *
 * Each PackedDamageAndWear (8 bytes, pack(1)):
 *   [+0..3]   DWORD partID
 *   [+4..7]   DWORD packedDamWear
 *               // (damagePercent & 0xFF) << 24 | (wear & 0xFFFFFF)
 *
 * Source struct: MCity/Server/MCDefs.h:1577 (DamageAndWearMsg) +
 *                MCDefs.h:1571 (PackedDamageAndWear).
 * Handler:       MCity/Server/MCParts.cpp:613 (ReportPostRaceDamage).
 */
export declare class DamageAndWearMessage extends MessageNodeBody {
    static readonly HEADER_SIZE = 8;
    static readonly RECORD_SIZE = 8;
    private _msgNo;
    private _raceId;
    private _noParts;
    private _records;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get raceId(): number;
    set raceId(val: number);
    /** Declared number of records in the message. */
    get noParts(): number;
    /** Returns each (partId, damagePercent, wear) entry, unpacking packedDamWear. */
    getEntries(): {
        partId: number;
        damagePercent: number;
        wear: number;
    }[];
    setEntries(entries: ReadonlyArray<{
        partId: number;
        damagePercent: number;
        wear: number;
    }>): void;
    toString(): string;
}
