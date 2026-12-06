import { BytableObject } from "./types.js";
/**
 * tsMCom_Pkt_GameData — room channel data blob.
 *
 * MSVC default packing (32-bit, little-endian). Wire layout:
 *   +0   raceID              int32 LE
 *   +4   raceName[64]        char[64]  (NPS_GAMENAME_LEN)
 *   +68  entryFee            int32 LE
 *   +72  purseBonusPerPlayer int32 LE
 *   +76  purseBonusPerRace   int32 LE
 *   +80  (maxNPSracers:4 | minNPSracers:4<<4)  uint8
 *   +81  (numRounds:4 | numLaps:4<<4)           uint8
 *   +82  flags: backwardRace:0, mirrored:1, nightDriving:2,
 *                weatherDriving:3, damageMode:4-5, traffic:6, handicapped:7
 *   +83  1 byte padding (align mode to 4 bytes)
 *   +84  mode                eRoomMode = int32 LE
 *   +88  sponsorBPT          uint32 LE
 *   +92  minlevel            uint8
 *   +93  maxlevel            uint8
 *   +94  requiredBodyClass   uint8
 *   +95  maxPowerClass       uint8
 *   +96  bDisallowNOS:1      BOOL bitfield (4-byte int storage unit)
 *   +100 (raceInProgress:1 | connectedPlayers:4<<1)  char bitfield
 *   +101 3 bytes padding (align hostID to 4 bytes)
 *   +104 hostID              uint32 LE
 *   +108 hostName[30]        char[30]  (kMAX_PLAYER_NAME)
 *   +138 2 bytes padding (align userID[6] to 4 bytes)
 *   +140 userID[6]           uint32[6] LE
 *   +164 dbCarID[6]          int32[6]  LE
 *   +188 dbBptID[6]          int32[6]  LE
 *   +212 majorVersionNum     uint32 LE
 *   +216 minorVersionNum     uint32 LE
 *   +220 revisionVersionNum  uint32 LE
 *   +224 (end of struct, padded to 256 bytes)
 */
export declare class BytableChannelData implements BytableObject {
    protected name_: string;
    private _raceID;
    private _raceName;
    private _entryFee;
    private _purseBonusPerPlayer;
    private _purseBonusPerRace;
    private _byte80;
    private _byte81;
    private _byte82;
    private _pad83;
    private _mode;
    private _sponsorBPT;
    private _minlevel;
    private _maxlevel;
    private _requiredBodyClass;
    private _maxPowerClass;
    private _bDisallowNOS;
    private _byte100;
    private _pad101;
    private _hostID;
    private _hostName;
    private _pad138;
    private _userID;
    private _dbCarID;
    private _dbBptID;
    private _majorVersionNum;
    private _minorVersionNum;
    private _revisionVersionNum;
    private _pad224;
    private static _si32;
    private static _ui32;
    private get _fields();
    get serializeSize(): number;
    serialize(): Buffer;
    deserialize(buffer: Buffer): void;
    get json(): {
        name: string;
        serializeSize: number;
        value: string;
    };
    setName(name: string): void;
    get name(): string;
    get value(): Buffer;
    setValue(_value: string | number | Buffer): void;
    getUint16(offset: number): number;
    getUint32(offset: number): number;
    toHexString(): string;
    private static _readI32;
    private static _writeI32;
    private static _readU32;
    private static _writeU32;
    get raceID(): number;
    set raceID(val: number);
    get raceName(): string;
    set raceName(val: string);
    get entryFee(): number;
    set entryFee(val: number);
    get purseBonusPerPlayer(): number;
    set purseBonusPerPlayer(val: number);
    get purseBonusPerRace(): number;
    set purseBonusPerRace(val: number);
    get maxNPSracers(): number;
    set maxNPSracers(val: number);
    get minNPSracers(): number;
    set minNPSracers(val: number);
    get numRounds(): number;
    set numRounds(val: number);
    get numLaps(): number;
    set numLaps(val: number);
    get backwardRace(): boolean;
    set backwardRace(val: boolean);
    get mirrored(): boolean;
    set mirrored(val: boolean);
    get nightDriving(): boolean;
    set nightDriving(val: boolean);
    get weatherDriving(): boolean;
    set weatherDriving(val: boolean);
    get damageMode(): number;
    set damageMode(val: number);
    get traffic(): boolean;
    set traffic(val: boolean);
    get handicapped(): boolean;
    set handicapped(val: boolean);
    get mode(): number;
    set mode(val: number);
    get sponsorBPT(): number;
    set sponsorBPT(val: number);
    get minlevel(): number;
    set minlevel(val: number);
    get maxlevel(): number;
    set maxlevel(val: number);
    get requiredBodyClass(): number;
    set requiredBodyClass(val: number);
    get maxPowerClass(): number;
    set maxPowerClass(val: number);
    get bDisallowNOS(): boolean;
    set bDisallowNOS(val: boolean);
    get raceInProgress(): boolean;
    set raceInProgress(val: boolean);
    get connectedPlayers(): number;
    set connectedPlayers(val: number);
    get hostID(): number;
    set hostID(val: number);
    get hostName(): string;
    set hostName(val: string);
    getUserID(index: number): number;
    setUserID(index: number, val: number): void;
    getDbCarID(index: number): number;
    setDbCarID(index: number, val: number): void;
    getDbBptID(index: number): number;
    setDbBptID(index: number, val: number): void;
    get majorVersionNum(): number;
    set majorVersionNum(val: number);
    get minorVersionNum(): number;
    set minorVersionNum(val: number);
    get revisionVersionNum(): number;
    set revisionVersionNum(val: number);
}
