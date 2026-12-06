import { ChatMessage } from "./ChatMessage.js";
import { Room } from "./Room.js";
export declare class RoomServer {
    _serverId: any;
    _serverName: any;
    _defaultRoomName: string;
    _hostname: string;
    _port: number;
    _roomList: Map<string, Room>;
    _charList: Map<number, ChatMessage>;
    constructor(serverId: number, serverName: string, hostname: string, port: number);
    get roomList(): string[];
    get rooms(): Room[];
    getRoomByCommId(commId: number): Room | undefined;
    addUser(personaId: number): void;
}
