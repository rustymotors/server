import type { Serializable, NPSMessage } from './types.js';
import { RawMessageHeader } from './RawMessageHeader.js';
export declare function int2Real(x: number): number;
export declare function fixed2Real(x: number): number;
export declare function float2Real(x: number): number;
export declare function real2Float(x: number): number;
export declare function real(x: number): number;
export declare const RMDEGREE2RAD = 0.01745328;
export declare function rmDegree2Real(a: number): number;
export declare function rmReal2Rad(a: number): number;
export declare function rmReal2Degree(a: number): number;
export declare function floatFrom5Dot3(b: number): number;
export declare function floatTo5Dot3(f: number): number;
export declare class CarDecal implements Serializable {
    private _backgroundImage;
    private _forgroundImage;
    private _color0;
    private _color1;
    constructor();
    get compressed(): Buffer;
    set compressed(val: Buffer);
    get sizeOf(): number;
    serialize(): Buffer<ArrayBufferLike>;
    deserialize(buf: Buffer): void;
}
export declare class CarIds implements Serializable {
    private dbCarID;
    private dbBptID;
    private dbSkinID;
    private _driverModelType;
    private _driverSkinColor;
    private _driverHairColor;
    private _driverShirtColor;
    private _driverPantsColor;
    private _flags;
    private _skinFlags;
    private _CarDecal;
    constructor();
    /**
     * Sets the driver model type for the user.
     *
     * @param val - The numeric value representing the driver model type.
     *              This value is processed by the `setByte` function before assignment.
     */
    set driverModelType(val: number);
    set skinFlags(val: number);
    set flags(val: number);
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
export declare class UserData implements Serializable {
    private _carIds;
    private _lobbyId;
    private _clubId;
    private _flags;
    private _performance;
    private _points;
    private _level;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get lobbyId(): number;
}
export declare class UserInfo implements Serializable {
    private _userId;
    private _username;
    private _userData;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get userId(): number;
    set userId(val: number);
    get userName(): string;
    set userName(val: string);
    get userData(): UserData;
    set userData(val: UserData);
    get personaId(): number;
    set personaId(val: number);
    setUserName(username: string): void;
    getUserName(): string;
}
export declare class UserInfoMessage implements NPSMessage {
    private _header;
    private _userInfo;
    constructor();
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
    get id(): number;
    setOpCode(val: number): void;
    get length(): number;
    get userInfo(): UserInfo;
    setUserInfo(val: UserInfo): void;
    get header(): RawMessageHeader;
}
export declare class UserJoinedChannelMessage implements Serializable {
    private _userName;
    private _userId;
    private _commId;
    private _userData;
    private _personaId;
    constructor(userName: string, userId: number, commId: number, userData: UserData, personaId?: number);
    get sizeOf(): number;
    serialize(): Buffer<ArrayBuffer>;
    deserialize(buf: Buffer): void;
}
