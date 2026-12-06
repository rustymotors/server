import http from "node:http";
import type { ServerLogger } from "rusty-motors-shared";
/**
 * Interface for web server management
 */
export interface IWebServerManager {
    start(port: number): Promise<void>;
    stop(): Promise<void>;
    isRunning(): boolean;
    getServer(): http.Server;
}
/**
 * Manages the HTTP web server lifecycle
 *
 * Note: This manager creates and manages the HTTP server, but the actual
 * TCP connection handling is done by NetworkServerManager. The web server
 * receives connections via `server.emit('connection', socket)` to support
 * both HTTP and raw packet handling on the same port.
 */
export declare class WebServerManager implements IWebServerManager {
    private server;
    private readonly log;
    private readonly requestHandler;
    private isServerReady;
    constructor(log: ServerLogger, requestHandler: http.RequestListener);
    /**
     * Marks the web server as ready to receive connections
     *
     * Note: The actual TCP listening is handled by NetworkServerManager.
     * This method just marks the server as ready. The server receives
     * connections via `server.emit('connection', socket)` from the TCP server.
     *
     * @param port - The port number (for logging purposes)
     */
    start(port: number): Promise<void>;
    /**
     * Stops the web server and closes all connections
     *
     * @returns A promise that resolves when the server is stopped
     */
    stop(): Promise<void>;
    /**
     * Checks if the web server is running
     *
     * @returns true if the server is ready to receive connections
     */
    isRunning(): boolean;
    /**
     * Gets the HTTP server instance
     *
     * This is used by NetworkServerManager to emit connection events
     * to the HTTP server. The server is always available after construction.
     *
     * @returns The HTTP server instance
     */
    getServer(): http.Server;
}
