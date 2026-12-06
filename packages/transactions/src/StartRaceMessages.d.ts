import { MessageNodeBody, type Serializable } from "rusty-motors-shared";
/**
 * Fixed-size racer entry in the inbound MC_RACE_START packet.
 *
 * Wire layout (9 bytes, pack(1) — confirmed by capture):
 *   DWORD id;          // 4
 *   DWORD vehicleID;   // 4
 *   BYTE  isHuman;     // 1
 */
export declare class StartingRacers implements Serializable {
    private _id;
    private _vehicleId;
    private _isHuman;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get id(): number;
    get vehicleId(): number;
    get isHuman(): boolean;
    set id(val: number);
    set vehicleId(val: number);
    set isHuman(val: boolean);
}
/**
 * Fixed-size racer entry in the outbound MC_RACE_STARTED reply.
 *
 * Wire layout (5 bytes, pack(1)):
 *   DWORD id;         // 4
 *   BYTE  isntValid;  // 1
 */
export declare class StartingRacersResult implements Serializable {
    private _id;
    private _isntValid;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get id(): number;
    get isntValid(): boolean;
    set id(val: number);
    set isntValid(val: boolean);
}
/**
 * Inbound MC_RACE_START (msgNo 232 / 0xE8). Sent by the host client when it
 * wants to begin the race that was previously created and joined.
 *
 * Wire layout (70 bytes, pack(1) — confirmed by capture):
 *   WORD            msgNo;             // offset 0, size 2
 *   MCOTS_INTRAID   raceID;            // offset 2, size 4 (DWORD)
 *   StartingRacers  racers[6];         // offset 6, size 54 (6 * 9)
 *   BYTE            multiRoundLimit;   // offset 60
 *   BYTE            numLaps;           // offset 61
 *   DWORD           lobbyFlags;        // offset 62, size 4
 *   WORD            dialinTicks[2];    // offset 66, size 4
 *
 * Source struct: MCity/Server/MCDefs.h:1414 (StartRaceMsg).
 * Handler:        MCity/Server/MCRaces.cpp:2880 (MCRaces_StartRace).
 */
export declare class StartRaceMessage extends MessageNodeBody {
    private _msgNo;
    private _raceId;
    private _racers;
    private _multiRoundLimit;
    private _numLaps;
    private _lobbyFlags;
    private _dialinTicks;
    constructor();
    get sizeOf(): number;
    private _doSerialize;
    serialize(): Buffer<ArrayBufferLike>;
    private _doDeSerialize;
    deserialize(buf: Buffer): void;
    get raceId(): number;
    get racers(): readonly StartingRacers[];
    get multiRoundLimit(): number;
    get numLaps(): number;
    get lobbyFlags(): number;
    get dialinTick0(): number;
    get dialinTick1(): number;
    toString(): string;
}
/**
 * Outbound MC_RACE_STARTED (msgNo 233 / 0xE9). Reply to MC_RACE_START telling
 * the client whether the race may start, and which racers are valid.
 *
 * Wire layout (40 bytes, pack(1)):
 *   WORD                  msgNo;        // offset 0, size 2
 *   MCOTS_INTRAID         raceID;       // offset 2, size 4
 *   BOOL                  okToStart;    // offset 6, size 4 (Win32 BOOL = int)
 *   StartingRacersResult  racers[6];    // offset 10, size 30 (6 * 5)
 *
 * Source struct: MCity/Server/MCDefs.h:1433 (StartRaceResultMsg).
 */
export declare class StartRaceResultMessage extends MessageNodeBody {
    private _msgNo;
    private _raceId;
    private _okToStart;
    private _racers;
    constructor();
    get sizeOf(): number;
    private _doSerialize;
    serialize(): Buffer<ArrayBufferLike>;
    private _doDeSerialize;
    deserialize(buf: Buffer): void;
    set raceId(val: number);
    set okToStart(val: boolean);
    /** Replace racer entry at the given slot (0..5). */
    setRacer(idx: number, id: number, isntValid?: boolean): void;
    get raceId(): number;
    get okToStart(): boolean;
    get racers(): readonly StartingRacersResult[];
    toString(): string;
}
