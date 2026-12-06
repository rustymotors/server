import { BaseSerializable } from "./BaseSerializable.js";
export declare class MiniUserInfo extends BaseSerializable {
    userId: number;
    userName: string;
    constructor(userId: number, userName: string);
    serialize(): Buffer;
    getByteSize(): number;
    toString(): string;
}
export declare class MiniUserList extends BaseSerializable {
    private channelId;
    private channelUsers;
    constructor(channelId: number);
    addChannelUser(user: MiniUserInfo): void;
    serialize(): Buffer;
    getByteSize(): number;
    toString(): string;
}
