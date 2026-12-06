import { MessageNodeBody } from "rusty-motors-shared";
/**
 * Inbound MC_CRC_POST_RACE_DATA (msgNo 435 / 0x01B3).
 *
 * Post-race counterpart to MC_CRC_PRE_RACE_DATA. Sent after the sim ends so
 * the server can compare each racer's post-race vehicle/model CRCs against
 * the pre-race CRCs saved during sequence-47 — any mismatch indicates a
 * cheater swapped parts or vehicles mid-race.
 *
 * Wire layout (pack(1), fixed 58 bytes):
 *   [0..1]    WORD             msgNo            (= 435)
 *   [2..5]    DWORD            checkSum         CRC of struct, computed with
 *                                                this field zero
 *   [6..9]    MCOTS_INTRAID    raceID           (DWORD)
 *   [10..57]  TypePostRacePlayerCRC playerCRC[4]  per-racer post-race CRCs
 *
 * Each TypePostRacePlayerCRC (12 bytes, pack(1)):
 *   [+0..3]   DWORD playerID
 *   [+4..7]   DWORD playerVehicleCRC
 *   [+8..11]  DWORD playerModelCRC
 *
 * Source struct: MCity/Server/MCDefs.h:2410 (CRCPostRaceData) +
 *                MCDefs.h:2391 (TypePostRacePlayerCRC).
 * Handler:       MCity/Server/MCRaces.cpp:1631 (MCRaces_CRCPostRaceData).
 */
export declare class CrcPostRaceDataMessage extends MessageNodeBody {
    static readonly MAX_PLAYERS = 4;
    static readonly PLAYER_RECORD_SIZE = 12;
    static readonly HEADER_SIZE = 10;
    static readonly FIXED_SIZE: number;
    private _msgNo;
    private _checkSum;
    private _raceId;
    private _playerIds;
    private _playerVehicleCrcs;
    private _playerModelCrcs;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get checkSum(): number;
    set checkSum(val: number);
    get raceId(): number;
    set raceId(val: number);
    /**
     * Returns the four (playerId, playerVehicleCRC, playerModelCRC) records.
     * Slots that weren't filled by the client come through as zeros.
     */
    getPlayerCrcs(): {
        playerId: number;
        playerVehicleCRC: number;
        playerModelCRC: number;
    }[];
    setPlayerCrc(slot: number, playerId: number, playerVehicleCRC: number, playerModelCRC: number): void;
    toString(): string;
}
