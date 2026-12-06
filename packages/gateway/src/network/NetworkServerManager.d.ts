import { type Server, type Socket as TcpSocket } from "node:net";
import { type RemoteInfo, type Socket as UdpSocket } from "node:dgram";
import type { ServerLogger } from "rusty-motors-shared";
/**
 * Represents a network server (TCP or UDP)
 */
export interface NetworkServer {
    port: number;
    server: Server | UdpSocket;
    type: "tcp" | "udp";
}
/**
 * Handler for TCP socket connections
 */
export type SocketConnectionHandler = (params: {
    incomingSocket: TcpSocket;
}) => void;
/**
 * Handler for UDP messages
 */
export type UdpMessageHandler = (message: Buffer<ArrayBufferLike>, rinfo: RemoteInfo) => void;
/**
 * Interface for network server management
 */
export interface INetworkServerManager {
    startTcpServer(port: number, handler: SocketConnectionHandler): Promise<Server>;
    startUdpServer(port: number, handler: UdpMessageHandler): Promise<UdpSocket>;
    shutdownAll(): Promise<void>;
    getActiveServers(): NetworkServer[];
}
/**
 * Manages TCP and UDP network servers
 *
 * This class handles the creation, lifecycle, and shutdown of TCP and UDP servers.
 * It tracks all active servers and provides methods to start and stop them.
 */
export declare class NetworkServerManager implements INetworkServerManager {
    private readonly tcpServers;
    private readonly udpSockets;
    private readonly log;
    private readonly backlogAllowedCount;
    constructor(log: ServerLogger, backlogAllowedCount?: number);
    /**
     * Starts a TCP server on the specified port
     *
     * @param port - The port number to listen on
     * @param handler - The connection handler function
     * @returns A promise that resolves to the Server instance
     * @throws {Error} If a server is already running on the port
     */
    startTcpServer(port: number, handler: SocketConnectionHandler): Promise<Server>;
    /**
     * Starts a UDP socket on the specified port
     *
     * @param port - The port number to bind to
     * @param handler - The message handler function that receives (message, rinfo, socket)
     * @returns A promise that resolves to the UdpSocket instance
     * @throws {Error} If a socket is already bound to the port
     */
    startUdpServer(port: number, handler: UdpMessageHandler): Promise<UdpSocket>;
    /**
     * Shuts down all TCP servers and UDP sockets
     *
     * @returns A promise that resolves when all servers are closed
     */
    shutdownAll(): Promise<void>;
    /**
     * Gets all active servers (TCP and UDP)
     *
     * @returns An array of NetworkServer objects representing all active servers
     */
    getActiveServers(): NetworkServer[];
}
