import { MessageNodeBody } from './MessageNode.js';
import type { Serializable } from './types.js';
export declare class RaceInfo implements Serializable {
    private _raceId;
    private _createTime;
    private _initialStartTime;
    private _lastKeepAlive;
    private _lobbyId;
    private _qualifyingTime;
    private _entryFee;
    private _purse;
    private _purseBonusPerPlayer;
    private _purseBonusPerRace;
    private _eventId;
    private _raceHistoryId;
    private _timeTrialQualifyingPointsAward;
    private _timeTrialQuialiyingCashAward;
    private _timeTrialBonusPointsAward;
    private _timeTrialBonusCashAward;
    private _timeTrialBonusIncrementTicks;
    private _lobbyFlags;
    private _racePointsFactor;
    private _raceCashFactor;
    private _trackCRC;
    private _sliceInfoCRC;
    private _dialInTicks;
    private _numberSlices;
    private _numberLaps;
    private _startSlice;
    private _endSlice;
    private _minLevel;
    private _timeTrialNumberLaps;
    private _clubNumLaps;
    private _raceType;
    private _turfId;
    private _multiRoundLimit;
    private _racingState;
    private _numberHumanPlayers;
    private _numberAIPlayers;
    private _humanResultsCount;
    private _aiResultsCount;
    private _isPlinkSlipRace;
    private _isClubRace;
    private _isRaceSponsored;
    private _isTeamTrialRace;
    private _isRaceInvalid;
    private _isNOSDisallowed;
    private _partPrizesMax;
    private _powerClassId;
    private _bodyClassId;
    private _password;
    private _multiRoundWinners;
    private _racers;
    private _placement;
    private _timeTrialBaseTimeUnderPar;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare class Racer implements Serializable {
    private _id;
    private _connectionId;
    private _clubId;
    private _vehicleId;
    private _raceTime;
    private _bestLapTime;
    private _topSpeedMPS100;
    private _avgSpeed;
    private _prizeId;
    private _cashWon;
    private _racePoints;
    private _resultFlags;
    private _status;
    private _isHuman;
    private _wantsToRaceAgain;
    private _numRoundsWon;
    private _hasSentPreRaceCRC;
    private _hasSentPostRaceCRC;
    private _canCheat;
    private _preRaceScrapValue;
    private _violationEventFlags;
    private _bestRoundTimeTicks;
    private _hignestRoundTopSpeedMPS100;
    private _savedCarCRCs;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare class RacerList implements Serializable {
    private _items;
    private _itemSize;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare class RacerSorted implements Serializable {
    private _racerIndex;
    private _completeTime;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare class RacerSortedList implements Serializable {
    private _items;
    private _itemSize;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare class PostRacePlayerCRC implements Serializable {
    private _playerId;
    private _playerVehicleCRC;
    private _playerModelCRC;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare class PostRacePlayerCRCList implements Serializable {
    private _items;
    private _itemSize;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare enum RacerStatus {
    Empty = 0,
    Racing = 1,
    Aborted = 3,
    Faulted = 4,
    DidNotFinish = 5,
    Quit = 6,
    Finished = 7
}
export declare enum RaceState {
    Empty = 0,
    Racing = 1,
    RoundResolved = 2,
    RacersResolved = 3
}
export declare const MAX_HUMANS_ALLOWED_IN_RACE = 4;
export declare class RaceCreatedMessage extends MessageNodeBody {
    private _msgNo;
    private _raceId;
    private _entryFee;
    private _perPlayerPurseBonus;
    private _password;
    private _raceHistoryId;
    private _perRacePurseBonus;
    constructor();
    get sizeOf(): any;
    private _doSerialize;
    serialize(): Buffer<ArrayBufferLike>;
    private _doDeSerialize;
    deserialize(buf: Buffer): void;
    set raceId(val: number);
    set entryFee(val: number);
    set perPlayerPurseBonus(val: number);
    setPassword(val: string): void;
    set raceHistoryId(val: number);
    set perRacePurseBonus(val: number);
    toString(): string;
}
export declare class JoinRaceMessage extends MessageNodeBody {
    private _msgNo;
    private _raceId;
    private _vehicleId;
    private _powerClass;
    constructor();
    get sizeOf(): number;
    private _doSerialize;
    serialize(): Buffer<ArrayBufferLike>;
    private _doDeSerialize;
    deserialize(buf: Buffer): void;
    toString(): string;
}
export declare class RaceJoinedMessage extends MessageNodeBody {
    private _msgNo;
    private _raceId;
    private _password;
    constructor();
    get sizeOf(): any;
    private _doSerialize;
    serialize(): Buffer<ArrayBufferLike>;
    private _doDeSerialize;
    deserialize(buf: Buffer): void;
    set raceId(val: number);
    setPassword(val: string): void;
    toString(): string;
}
