import type { GatewayOptions } from "./types.js";
import { type ShutdownHandler } from "./signals/ProcessSignalHandler.js";
/**
 * Gateway server
 * @see {@link getGatewayServer()} to get a singleton instance
 */
export declare class Gateway implements ShutdownHandler {
    private readonly gatewayConfig;
    log: import("@rustymotors/logging").ServerLogger;
    private readonly lifecycleManager;
    private readonly networkManager;
    private readonly portRouterRegistry;
    private readonly signalHandler;
    private readonly webServerManager;
    private readonly socketconnection;
    /**
     * Gets the shared server configuration (for backward compatibility)
     * @returns The shared Configuration object
     */
    get config(): import("rusty-motors-shared").Configuration;
    /**
     * Gets the current server status as a string (for backward compatibility)
     * @returns The current status as a string
     */
    get status(): string;
    /**
     * Creates an instance of GatewayServer.
     * @param {GatewayOptions} options
     */
    constructor({ config, log, backlogAllowedCount, tcpListeningPortList, udpListeningPortList, webPort, socketConnectionHandler, }: GatewayOptions);
    /**
     * Starts the GatewayServer.
     *
     * This method initializes the server, starts new servers on the specified ports,
     * and sets up the web server connection. If the web server is not defined, it throws an error.
     * Finally, it updates the server status to "running".
     *
     * @throws {Error} If the web server is undefined.
     */
    start(): Promise<void>;
    /**
     * Shutdown handler implementation for SignalHandler
     * This is called when SIGINT is received
     *
     * @returns {Promise<void>} A promise that resolves when the server has stopped
     */
    shutdown(): Promise<void>;
    /**
     * Gracefully stops the GatewayServer and exits the process.
     *
     * This method first stops the GatewayServer by calling the `stop` method,
     * and then exits the Node.js process with a status code of 0.
     *
     * @returns {Promise<void>} A promise that resolves when the server has stopped and the process has exited.
     */
    exit(): Promise<void>;
    /**
     * Stops the GatewayServer.
     *
     * This method performs the following actions:
     * 1. Marks the GatewayServer as stopping.
     * 2. Stops the servers by calling `shutdownServers`.
     * 3. Marks the GatewayServer as stopped.
     * 4. Resets the global state by creating and saving the initial state.
     *
     * @returns {Promise<void>} A promise that resolves when the server has been stopped.
     */
    stop(): Promise<void>;
    /**
     * Shuts down all active servers and stops the web server.
     *
     * @private
     * @async
     */
    private shutdownServers;
    /**
     * Initializes the GatewayServer by setting up the web server and registering routes.
     *
     * - Registers default port router configuration.
     * - Sets the global port router registry for backward compatibility.
     * - Registers signal handler for graceful shutdown on SIGINT.
     */
    private init;
}
export declare const messageStats: Map<number, number>;
