import { MessageNodeBody } from "rusty-motors-shared";
/**
 * Inbound MC_UPDATE_BODY_DAMAGE (msgNo 202 / 0x00CA).
 *
 * Reports the visual body-damage blob for a vehicle. raceID may be 0 (out of
 * race / arcade) or a valid raceID (end-of-race damage commit). The legacy
 * server upserts the blob into the vehicle row via stored procedure.
 *
 * Wire layout (pack(1), variable size, 12-byte header + damage[damageLength]):
 *   [0..1]    WORD   msgNo            (= 202)
 *   [2..5]    DWORD  vehicleID
 *   [6..9]    DWORD  raceID           (0 if out of race)
 *   [10..11]  WORD   damageLength
 *   [12..]    BYTE   damage[damageLength]
 *
 * Source struct: MCity/Server/MCDefs.h:1562 (BodyDamage).
 * Handler:       MCity/Server/MCCar.cpp:999 (UpdateBodyDamage).
 */
export declare class BodyDamageMessage extends MessageNodeBody {
    static readonly HEADER_SIZE = 12;
    private _msgNo;
    private _vehicleId;
    private _raceId;
    private _damageLength;
    private _damage;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get vehicleId(): number;
    set vehicleId(val: number);
    get raceId(): number;
    set raceId(val: number);
    /** Declared length of the damage blob in bytes. */
    get damageLength(): number;
    /** Damage blob bytes (defensive copy). Length matches damageLength when uncorrupted. */
    get damage(): Buffer;
    setDamage(bytes: Buffer): void;
    toString(): string;
}
