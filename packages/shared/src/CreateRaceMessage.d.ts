import { MessageNodeBody } from './MessageNode.js';
import type { Serializable } from './types.js';
export declare class CreateRaceMessage extends MessageNodeBody {
    private _msgNo;
    private _lobbyId;
    private _entryFee;
    private _isClubRace;
    private _isPinkSlipRace;
    private _isTeamTrial;
    private _sponsorId;
    private _info;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
    get msgNo(): any;
    get lobbyId(): any;
    get entryFee(): any;
    get isClubRace(): boolean;
    get isPinkSlipRace(): boolean;
    get isTeamTrial(): boolean;
    get sponsorId(): boolean;
    get info(): CreateRaceInfo;
    toString(): string;
}
export declare class CreateRaceInfo implements Serializable {
    private _minLevel;
    private _maxLevel;
    private _maxHP;
    private _maxRacers;
    private _minRacers;
    private _numRounds;
    private _numLaps;
    private _isRaceBackwards;
    private _isRaceMirrored;
    private _isRaceAtNight;
    private _doesRaceHaveWeather;
    private _doesRaceHaveDamage;
    private _doesRaceHaveTraffic;
    private _doesRaceHaveAI;
    private _isRaceHandicapped;
    private _powerClass;
    private _bodyClass;
    private _isNOSDisallowed;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
}
