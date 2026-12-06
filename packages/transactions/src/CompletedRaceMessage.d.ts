import { MessageNodeBody } from "rusty-motors-shared";
/**
 * Inbound MC_RACER_COMPLETED_RACE (msgNo 234 / 0xEA). Sent by the client
 * when the local racer crosses the finish line, reporting the result of
 * the race.
 *
 * Note: the MCO header also defines MC_RACE_RESULTS = 221, but the legacy
 * server has no dispatch for that opcode anywhere. 234 is the only race-
 * completion opcode actually wired through MCServer.cpp:3486 to
 * MCRaces_RacerCompletedRace.
 *
 * The original server (MCRaces.cpp:4913 `MCRaces_RacerCompletedRace`):
 *   - validates raceID and persona-in-race
 *   - rejects mismatched persona (anti-cheat: MC_POSSIBLE_CHEAT)
 *   - validates racing state == MCRaces_RACINGSTATE_RACING
 *   - persists the result to the race history database
 *   - awards cash, points, ranks, and part prizes
 *   - notifies other racers when all racers have reported
 *
 * Wire layout (variable, pack(1)):
 *   [0..1]    WORD             msgNo            (= 234)
 *   [2..3]    WORD             topSpeed         m/s, this race
 *   [4..7]    MCOTS_INTRAID    raceID           (DWORD)
 *   [8..11]   DWORD            id               persona id (or AI id)
 *   [12..15]  DWORD            completionTime   start..finish, in 64Hz ticks
 *   [16..19]  DWORD            bestLapTime      this race, 64Hz ticks
 *   [20..21]  WORD             avgSpeed         m/s, this race
 *   [22..25]  DWORD            securityFlags    client-detected cheats bitmask
 *   [26..29]  DWORD            travelMapLength  uncompressed length of travelMap
 *   [30..]    BYTE             travelMap[travelMapLength]
 *
 * Source struct: MCity/Server/MCDefs.h:1443 (CompletedRaceMsg).
 * Handler:        MCity/Server/MCRaces.cpp:4913 (MCRaces_RacerCompletedRace).
 */
export declare class CompletedRaceMessage extends MessageNodeBody {
    static readonly FIXED_PREFIX_SIZE = 30;
    private _msgNo;
    private _topSpeed;
    private _raceId;
    private _id;
    private _completionTime;
    private _bestLapTime;
    private _avgSpeed;
    private _securityFlags;
    private _travelMapLength;
    private _travelMap;
    constructor();
    get sizeOf(): number;
    private _doSerialize;
    serialize(): Buffer<ArrayBufferLike>;
    private _doDeSerialize;
    deserialize(buf: Buffer): void;
    get raceId(): number;
    /** Persona id of the racer who finished. May be an AI id. */
    get id(): number;
    /** Top speed during the race, in m/s. */
    get topSpeed(): number;
    /** Average speed during the race, in m/s. */
    get avgSpeed(): number;
    /** Total race time, start to finish, in 64Hz ticks. */
    get completionTime(): number;
    /** Best single-lap time during the race, in 64Hz ticks. */
    get bestLapTime(): number;
    /** Bitmask of client-detected cheat indicators. Non-zero deserves scrutiny. */
    get securityFlags(): number;
    /** Uncompressed length of the travelMap blob. */
    get travelMapLength(): number;
    /** Compressed travel-map bytes (defensive copy). Length matches travelMapLength when uncorrupted. */
    get travelMap(): Buffer;
    set raceId(val: number);
    set id(val: number);
    set topSpeed(val: number);
    set avgSpeed(val: number);
    set completionTime(val: number);
    set bestLapTime(val: number);
    set securityFlags(val: number);
    setTravelMap(bytes: Buffer): void;
    toString(): string;
}
