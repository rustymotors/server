/**
 * Parsers for the application-layer packets that ride inside NPS relay
 * blobs (i.e., the bytes after the 16-byte NpsRelaySingleMessage envelope).
 *
 * These are *peer-to-peer* messages between game clients; the server is
 * normally just a relay and need not parse them. Parsing is useful for
 * structured logging, anti-cheat heuristics, and eventually for any
 * server-side simulation work.
 *
 * Source structures (all #pragma pack(1), little-endian on the wire):
 *   tPositionPkt        — MCity/Game/Security.h:114
 *   tCarData_Zipped     — MCity/Game/Security.h:102
 *   tRacerFinishedPkt   — MCity/Game/SPAM.c:71
 *   tScorePkt           — MCity/Game/SPAM.c:63
 *
 * The first byte of every relay blob is the application packet-type index,
 * dispatched by the client at MCity_d.exe!0x011a6a50. See
 * NpsRelayApplicationPacketType in NpsRelaySingleMessage.ts for the full
 * list.
 *
 * TODO(spam-festats-parser): no parser yet for SPAM_SYNC_FINAL_STATS (type 6).
 *   The payload is a 360-byte FeStats_Obj struct (MCity/Frontend/festats.h:44)
 *   carrying nested Car_tStats, GameSetup_tCarData* (host-only pointer that
 *   should be ignored on wire), and FeStats_tReportedInfo (place, raceTime,
 *   bestLapTime, topSpeed, avgSpeed, cashWon, racePoints, totalPoints,
 *   pointsToNextLevel, pointsToNextRank, old/new player level + rank,
 *   partPrizeBPT, awardedAbstractPartName, awardedFullPartName,
 *   partPrizeStarRating, teamCashBonus, teamPointBonus, teamCombinedPar).
 *   Note this is *peer broadcast* of stats — the server-authoritative copy
 *   arrives over MCOTS as MC_RACE_RESULTS (CompletedRaceMessage).
 *
 * TODO(spam-big-packet-reassembly): SpamBigPacketHeader parses one
 *   fragment's header but there is no reassembler yet. The client receives
 *   N chunks (totalChunks) with the same channelId0/channelId1 pair and
 *   memcpys each chunk's payload into a 0x810-byte slot at
 *   `chunkIndex * 0xec` (236) — see PACKET_ReceiveBigPacket_CALLBACK at
 *   MCity_d.exe!0x00690920. When chunkIndex == totalChunks - 1 the slot is
 *   dispatched to the inner packet-type handler. To reassemble server-side,
 *   key the slot map by (channelId0, channelId1).
 */
/**
 * One car's compressed position frame inside a SPAM_POSITION packet.
 *
 * Wire layout (36 bytes, pack(1)):
 *   [0]      i8  carIndex                       slot (0..5) within the race
 *   [1..9]   tPosCoord pos                      bit-packed XYZ position
 *   [10..15] tVelCoord linearVel                bit-packed XYZ linear velocity
 *   [16..21] tVelCoord angularVel               bit-packed XYZ angular velocity
 *   [22..29] tQuat qOrient (4 × i16)           orientation as quaternion
 *                                               (each component 14.2 fixed-point)
 *   [30..31] i16 sliceTotal                     current track slice (lap segment)
 *   [32..35] tSPAMflags flags (32-bit bitfield)
 *
 * Bit-packed coordinate fields:
 *   tPosCoord: xW(15)+xNeg(1) | yW(15)+yNeg(1) | zW(15)+zNeg(1) | xF(8) | yF(8) | zF(8)
 *      → "whole" parts are 15-bit unsigned, "fractional" parts 8-bit unsigned,
 *        sign in the top bit of each whole-word
 *   tVelCoord: xW(7)+xNeg(1) | yW(7)+yNeg(1) | zW(7)+zNeg(1) | xF(8) | yF(8) | zF(8)
 *      → narrower whole parts (7-bit)
 *
 * SPAMflags bitfield:
 *   horn(1) wrongway(1) lights(2) brake(1) frontSkid(1) rearSkid(1) gear(4)
 *   reset(1) flying(1) newdata(1) disabledcollisions(MAXCARPOSITIONS=6)
 *
 * For now we expose the raw byte windows for each sub-field. The bit-packed
 * coordinates are not decoded into floats yet — see TODOs below.
 *
 * TODO(spam-position-coords): decode tPosCoord into {x, y, z} floats.
 *   Layout: word0 [xW:15][xNeg:1] | word1 [yW:15][yNeg:1] | word2 [zW:15][zNeg:1]
 *           | byte6 xF | byte7 yF | byte8 zF.
 *   Reconstruction: x = (xNeg ? -1 : 1) * (xW + xF/256) — verify against
 *   SPAM_UnCompressCarData (MCity_d.exe!0x?? per festats.cpp / SPAM.c:902).
 *
 * TODO(spam-position-coords): decode tVelCoord (linearVel and angularVel)
 *   into {x, y, z} floats. Same layout as tPosCoord but the whole-word is
 *   only 7 bits wide (smaller velocity range): [xW:7][xNeg:1] etc.
 */
export declare class CarPositionFrame {
    private readonly _buf;
    static readonly SIZE = 36;
    private constructor();
    static deserialize(buf: Buffer): CarPositionFrame;
    get carIndex(): number;
    /**
     * Raw 9-byte tPosCoord (XYZ position).
     * TODO(spam-position-coords): expose decoded {x, y, z} floats — see class doc.
     */
    get posBytes(): Buffer;
    /**
     * Raw 6-byte tVelCoord (linear velocity).
     * TODO(spam-position-coords): expose decoded {x, y, z} floats.
     */
    get linearVelBytes(): Buffer;
    /**
     * Raw 6-byte tVelCoord (angular velocity).
     * TODO(spam-position-coords): expose decoded {x, y, z} floats.
     */
    get angularVelBytes(): Buffer;
    /**
     * Quaternion orientation. Each axis is signed 14.2 fixed-point: the i16
     * value divided by 4 gives the floating-point component.
     */
    get orientation(): {
        x: number;
        y: number;
        z: number;
        w: number;
    };
    /** Track slice index (cumulative around the lap). */
    get sliceTotal(): number;
    /** Raw 32-bit SPAM flags bitfield. */
    get flagsRaw(): number;
    /** Decoded subset of the flags bitfield (the commonly-useful bits). */
    get flags(): {
        horn: boolean;
        wrongWay: boolean;
        brake: boolean;
        frontSkid: boolean;
        rearSkid: boolean;
        gear: number;
        reset: boolean;
        flying: boolean;
        newData: boolean;
        lights: number;
    };
}
/**
 * Inbound SPAM_POSITION (application packet type 5).
 *
 * Wire layout (variable, pack(1)):
 *   [0]    u8  PKTINDEX = 5
 *   [1..4] i32 tickSent                  client sequence (drop older for UDP)
 *   [5..]  CarPositionFrame[]            one or more 36-byte frames
 *
 * The number of frames is `(blobLen - 5) / 36`. Trailing bytes < 36 are
 * uninitialized/junk on the wire.
 */
export declare class SpamPositionPacket {
    private readonly _tickSent;
    private readonly _frames;
    static readonly HEADER_SIZE = 5;
    static readonly TYPE = 5;
    private constructor();
    static deserialize(buf: Buffer): SpamPositionPacket;
    get tickSent(): number;
    get frames(): readonly CarPositionFrame[];
}
/**
 * Inbound SPAM_FINISHED_RACE (application packet type 7) —
 * `tRacerFinishedPkt` (SPAM.c:71).
 *
 * Wire layout (8 bytes, pack(1)):
 *   [0]    u8  PKTINDEX = 7
 *   [1..4] i32 tickSent
 *   [5]    i8  carIndex
 *   [6]    i8  finishType    enum (won / lost / DNF / faulted etc.)
 *   [7]    i8  faulted       boolean-ish
 */
export declare class SpamRacerFinishedPacket {
    private readonly _tickSent;
    private readonly _carIndex;
    private readonly _finishType;
    private readonly _faulted;
    static readonly SIZE = 8;
    static readonly TYPE = 7;
    private constructor();
    static deserialize(buf: Buffer): SpamRacerFinishedPacket;
    get tickSent(): number;
    get carIndex(): number;
    /** Enum: see Frontend code; values include normal-finish / DNF / faulted. */
    get finishType(): number;
    get faulted(): boolean;
}
/**
 * Inbound SPAM_SCORE (application packet type 10) — `tScorePkt` (SPAM.c:63).
 *
 * Wire layout (6 bytes, pack(1)):
 *   [0]    u8  PKTINDEX = 10
 *   [1]    i8  carIndex
 *   [2..5] i32 stuntScore
 *
 * (The struct comment says "82 b" but that is a copy/paste from tStatPkt;
 * actual size is 6 bytes.)
 */
export declare class SpamScorePacket {
    private readonly _carIndex;
    private readonly _stuntScore;
    static readonly SIZE = 6;
    static readonly TYPE = 10;
    private constructor();
    static deserialize(buf: Buffer): SpamScorePacket;
    get carIndex(): number;
    get stuntScore(): number;
}
/**
 * Inbound BIG_PACKET (application packet type 8) — fragment-reassembly
 * wrapper. The leaked source decompiles as `PACKET_ReceiveBigPacket_CALLBACK`
 * (MCity_d.exe!0x00690920).
 *
 * Wire layout (16-byte header, then chunk payload):
 *   [0]      u8  PKTINDEX = 8
 *   [1]      u8  innerType        application packet type when reassembled
 *   [2]      u8  totalChunks
 *   [3]      u8  chunkIndex       zero-based
 *   [4..7]   i32 channelId0       BigChannel session marker (LE)
 *   [8..9]   u16 innerLength      total reassembled body length
 *   [10..11] padding (commonly 0xCC uninit memory on the wire)
 *   [12..15] i32 channelId1       second BigChannel session marker
 *   [16..]   bytes               this chunk's payload
 *
 * On the receiving client a 0x810-byte slot is reserved per channel; chunks
 * are memcpy'd at `chunkIndex * 0xec` (236) and dispatched to the inner
 * packet-type handler when `chunkIndex == totalChunks - 1`.
 */
export declare class SpamBigPacketHeader {
    private readonly _buf;
    static readonly SIZE = 16;
    static readonly TYPE = 8;
    private constructor();
    static deserialize(buf: Buffer): SpamBigPacketHeader;
    get innerType(): number;
    get totalChunks(): number;
    get chunkIndex(): number;
    get channelId0(): number;
    /** Total reassembled inner-message length (bytes). */
    get innerLength(): number;
    get channelId1(): number;
}
