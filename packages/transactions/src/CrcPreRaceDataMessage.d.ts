import { MessageNodeBody } from "rusty-motors-shared";
/**
 * Inbound MC_CRC_PRE_RACE_DATA (msgNo 434 / 0x01B2).
 *
 * Pre-race anti-cheat: after the client loads the track and cars but before
 * sim start, it sends CRCs over local game assets and per-racer car/parts
 * data so the server can verify nothing has been tampered with. The legacy
 * server compares the reported CRCs against authoritative values, sets
 * `bHasSentPreRaceCRC` for the racer, and OR-s mismatch flags into a
 * `suspiciousEventFlags` bitmask.
 *
 * Wire layout (pack(1)):
 *   [0..1]    WORD             msgNo            (= 434)
 *   [2..5]    DWORD            checkSum         CRC of the whole struct,
 *                                                computed with this field zero
 *   [6..9]    MCOTS_INTRAID    raceID           (DWORD)
 *   [10..13]  DWORD            trackCRC         track .frd file
 *   [14..17]  DWORD            sliceInfoCRC     sliceInfo.bin
 *   [18..21]  DWORD            pacejkaCRC       tire-model table
 *   [22..]    TypePreRacePlayerCRC playerCRC[4] per-racer car/parts CRCs
 *
 * Each TypePreRacePlayerCRC is fixed-size in the legacy header (16-byte
 * prefix + 60 * 8-byte TypePhysicsCRC = 496 bytes). However, observed
 * captures from the live client have a player-CRC region that is shorter
 * than 4 * 496 bytes — possibly because the client only fills slots for
 * actual racers, or because the wire format truncates trailing zero rows.
 * For now this parser keeps the player region as an opaque buffer and
 * leaves per-record decoding as a TODO.
 *
 * Source struct: MCity/Server/MCDefs.h:2398 (CRCPreRaceData).
 * Handler:       MCity/Server/MCRaces.cpp:1275 (MCRaces_CRCPreRaceData).
 */
export declare class CrcPreRaceDataMessage extends MessageNodeBody {
    static readonly HEADER_SIZE = 22;
    private _msgNo;
    private _checkSum;
    private _raceId;
    private _trackCRC;
    private _sliceInfoCRC;
    private _pacejkaCRC;
    private _playersBlob;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get checkSum(): number;
    set checkSum(val: number);
    get raceId(): number;
    set raceId(val: number);
    get trackCRC(): number;
    set trackCRC(val: number);
    get sliceInfoCRC(): number;
    set sliceInfoCRC(val: number);
    get pacejkaCRC(): number;
    set pacejkaCRC(val: number);
    /**
     * Raw per-racer CRC region (defensive copy). Decode TODO — see class doc.
     * Length matches the inbound wire size minus the 22-byte header.
     */
    get playersBlob(): Buffer;
    setPlayersBlob(bytes: Buffer): void;
    toString(): string;
}
