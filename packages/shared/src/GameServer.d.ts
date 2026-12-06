import { SerializedList } from './SerializedList.js';
import type { IRunningServerInfo, NPSMessage, Serializable } from './types.js';
export declare class GameServerLaunchInfo implements Serializable {
    private _commId;
    private _bestHost;
    constructor();
    get sizeOf(): any;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get commId(): any;
    get bestHost(): any;
}
export declare class RunningServerInfo implements IRunningServerInfo, Serializable {
    private _riff;
    private _commId;
    private _ipAddress;
    private _port;
    private _userId;
    private _numberOfPlayers;
    constructor();
    get sizeOf(): any;
    serialize(): Buffer;
    deserialize(_buf: Buffer): void;
    set riff(val: string);
    get commId(): number;
    set commId(val: number);
    get ipAddress(): string;
    set ipAddress(val: string);
    get port(): number;
    set port(val: number);
    get userId(): number;
    set userId(val: number);
    get numberOfPlayers(): number;
    set numberOfPlayers(val: number);
}
/**
 * NPS_GameServersInfo is the message passed back in response to
 * GetGameServersList (NPS_GAME_SERVERS_LIST).
 */
export declare class GameServerInfo implements Serializable {
    private _groupDescription;
    private _serverName;
    private _serverIp;
    constructor(name: string, ip: string);
    get sizeOf(): number;
    deserialize(buf: Buffer): void;
    serialize(): Buffer;
}
export declare class GameServerList implements Serializable {
    private _gameServers;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(_buf: Buffer): void;
    add(gameServer: GameServerInfo): void;
    get length(): number;
}
export declare class GameServerListHeader implements Serializable {
    private _structSize;
    private _numGameServers;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get numGameServers(): number;
    set numGameServers(val: number);
    get structSize(): number;
    set structSize(val: number);
}
export declare class GameServerListMessage implements NPSMessage {
    private _header;
    private _gameServerListHeader;
    private _gameServers;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(_buf: Buffer): void;
    get id(): number;
    set id(val: number);
    get length(): number;
    add(gameServer: GameServerInfo): void;
}
export declare class ReadyForGame implements Serializable {
    private _commId;
    private _userId;
    private _isReady;
    private _isMaster;
    constructor(commId: number, userId: number, isReady?: boolean, isMaster?: boolean);
    get sizeOf(): number;
    deserialize(_buf: Buffer): void;
    serialize(): Buffer<ArrayBuffer>;
}
export declare class ReadyForGameList extends SerializedList<ReadyForGame> {
}
