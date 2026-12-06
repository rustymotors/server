import { type ServerLogger } from 'rusty-motors-shared';
export declare function createUserJoinedChannelMessage(userId: number, commId: number, log: ServerLogger, connectionId: string): Promise<import("@rustymotors/binary").BytableMessage>;
