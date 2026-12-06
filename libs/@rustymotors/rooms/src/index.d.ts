import { BytableChannelData } from "@rustymotors/binary";
import { PrimaryRoomServer } from "./lib/PrimaryRoomServer.js";
export * from "./types.js";
export { receiveRoomData } from "./receiveRoomData.js";
export declare function getPrimaryRoomServer(host?: string, port?: number): PrimaryRoomServer;
export { BytableChannelData };
/**
 * riff is max 32 chars
 *
 * channelData is 256 bytes
 */
export type ChannelDef = {
    commId: number;
    riff: string;
    protocol: number;
    channelData: BytableChannelData;
    channelType: number;
    maxReadyPlayers: number;
};
export declare const roomList: Map<number, ChannelDef>;
