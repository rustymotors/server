import { type ServerLogger, type TaggedSocket } from 'rusty-motors-shared';
/**
 * Handles routing for the NPS (Network Play System) ports.
 *
 * @param taggedSocket - The socket connection with associated metadata to be routed.
 *
 * @remark If the socket's local port is undefined, the connection is closed immediately. On port 7003, an "ok to login" packet is sent upon connection.
 */
export declare function npsPortRouter({ taggedSocket, log, }: {
    taggedSocket: TaggedSocket;
    log?: ServerLogger;
}): Promise<void>;
/**
 * Processes incoming socket data, splits it into packets if necessary, and routes
 * the initial message for further handling. Sends the response back to the client
 * through the socket.
 */
export declare function processSocketData(data: Buffer<ArrayBufferLike>, log: ServerLogger, id: string, port: number, socket: TaggedSocket, connectionState?: {
    validated: boolean;
}): Promise<void>;
