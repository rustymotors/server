import { BytableChannelData } from "@rustymotors/binary";
import { User } from "./User.js";
export declare class Room {
    _name: string;
    _commId: number;
    _channelData: BytableChannelData;
    _protocol: number;
    _channelType: number;
    _maxReadyPlayers: number;
    _userList: Map<number, User>;
    constructor(commId: number, roomName: string);
    get name(): string;
    get commId(): number;
    get riff(): string;
    get channelData(): BytableChannelData;
    get protocol(): number;
    get channelType(): number;
    get maxReadyPlayers(): number;
    addUser(personaId: number, user: User): void;
    removeUser(personaId: number): void;
    get userList(): Map<number, User>;
}
export declare function generateChatRooms(): Room[];
export declare function generateStaticRooms(): Room[];
