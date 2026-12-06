import type { Serializable, NPSMessage } from './types.js';
import { BytableChannelData } from '@rustymotors/binary';
export declare class ChannelCreated implements Serializable {
    private _commId;
    private _riff;
    private _protocol;
    private _channelData;
    private _channelType;
    private _maxReadyPlayers;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    toString(): string;
    set commId(val: number);
    set riff(val: string);
    set protocol(val: number);
    get channelData(): BytableChannelData;
    set channelData(val: BytableChannelData);
    set channelType(val: number);
    set maxReadyPlayers(val: number);
}
export declare class RiffInfo implements Serializable {
    private _riffName;
    private _protocol;
    private _commId;
    private _password;
    private _channelType;
    private _connectedUsersCount;
    private _openChannelsCount;
    private _isUserConnected;
    private _channelData;
    private _numReadyPlayers;
    private _maxReadyPlayers;
    private _channelOwnerId;
    private _gameServerIsRunning;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer;
    deserialize(buf: Buffer): void;
    get riffName(): string;
    get protocol(): number;
    get commId(): number;
    get password(): string;
    get channelType(): number;
    get connectedUsersCount(): number;
    get openChannelsCount(): number;
    get isUserConnected(): boolean;
    get channelData(): BytableChannelData;
    get numReadyPlayers(): number;
    get maxReadyPlayers(): number;
    get channelOwnerId(): number;
    get gameServerIsRunning(): boolean;
    set riffName(val: string);
    set protocol(val: number);
    set commId(val: number);
    set password(val: string);
    set channelType(val: number);
    set connectedUsersCount(val: number);
    set openChannelsCount(val: number);
    set isUserConnected(val: boolean);
    set channelData(val: BytableChannelData);
    set numReadyPlayers(val: number);
    set maxReadyPlayers(val: number);
    set channelOwnerId(val: number);
    set gameServerIsRunning(val: boolean);
}
export declare class RiffList implements Serializable {
    private _riffs;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(_buf: Buffer): void;
    add(riff: RiffInfo): void;
    get length(): number;
}
export declare class RiffListHeader implements Serializable {
    private _structSize;
    private _numRiffs;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get numRiffs(): number;
    set numRiffs(val: number);
}
export declare class RiffInfoListMessage implements NPSMessage {
    private _id;
    private _riffListHeader;
    private _riffs;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(_buf: Buffer): void;
    get id(): number;
    set id(val: number);
    get length(): number;
    addRiff(riff: RiffInfo): void;
}
