import type { BytableMessage } from '@rustymotors/binary';
import type { ServerLogger } from 'rusty-motors-shared';
export interface RoomHandlerArgs {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}
export interface RoomHandlerResult {
    connectionId: string;
    messages: {
        serialize(): Buffer;
    }[];
}
type RoomHandler = (args: RoomHandlerArgs) => Promise<RoomHandlerResult>;
interface RoomHandlerEntry {
    opCode: number;
    name: string;
    handler: RoomHandler;
}
declare class RoomsRegistry {
    private readonly handlers;
    register(entry: RoomHandlerEntry): void;
    getHandler(opCode: number): RoomHandlerEntry | undefined;
}
export declare function createRoomHandlerRegistry(): RoomsRegistry;
export declare function getRoomHandlerRegistry(): RoomsRegistry;
export declare function clearRoomHandlerRegistry(): void;
export {};
