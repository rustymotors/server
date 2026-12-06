import type { Socket as TcpSocket } from "node:net";
import type { RemoteInfo, Socket as UdpSocket } from "node:dgram";
import { type ServerLogger } from "rusty-motors-shared";
/**
 * Handle incoming TCP connections
 *
 * @param {object} options
 * @param {TcpSocket} options.incomingSocket The incoming socket
 * @param {Logger} [options.log=getServerLogger({ name: "onDataHandler" })] The logger to use
 *
 */
export declare function onSocketConnection({ incomingSocket, log, }: {
    incomingSocket: TcpSocket;
    log?: ServerLogger;
}): void;
export declare function onUdpMessage({ incomingSocket, message, remoteInfo, log, }: {
    incomingSocket: UdpSocket;
    message: Buffer<ArrayBufferLike>;
    remoteInfo: RemoteInfo;
    log?: ServerLogger;
}): void;
