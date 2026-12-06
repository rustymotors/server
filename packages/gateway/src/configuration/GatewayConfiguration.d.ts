import type { Configuration, GatewayConfigurationProvider } from "rusty-motors-shared";
/**
 * Gateway-specific configuration options
 */
export interface GatewayConfigOptions {
    sharedConfig: Configuration;
    tcpPorts?: number[];
    udpPorts?: number[];
    webPort?: number;
    backlogAllowedCount?: number;
    loginServerPort?: number;
    lobbyServerPort?: number;
    diagnosticServerPort?: number;
}
/**
 * Interface for Gateway configuration
 */
export interface IGatewayConfiguration extends GatewayConfigurationProvider {
    getTcpPorts(): number[];
    getUdpPorts(): number[];
    getBacklogAllowedCount(): number;
}
/**
 * Manages Gateway-specific configuration
 *
 * This class wraps the shared Configuration and manages Gateway-specific
 * settings like ports and backlog. It provides a clean interface for
 * accessing both shared server configuration and Gateway-specific config.
 */
export declare class GatewayConfiguration implements IGatewayConfiguration {
    private readonly sharedConfig;
    private readonly tcpPorts;
    private readonly udpPorts;
    private readonly webPort;
    private readonly backlogAllowedCount;
    private readonly loginServerPort;
    private readonly lobbyServerPort;
    private readonly diagnosticServerPort;
    constructor(options: GatewayConfigOptions);
    /**
     * Gets the TCP ports to listen on
     *
     * @returns A copy of the TCP ports array
     */
    getTcpPorts(): number[];
    /**
     * Gets the UDP ports to listen on
     *
     * @returns A copy of the UDP ports array
     */
    getUdpPorts(): number[];
    /**
     * Gets the web server port
     *
     * @returns The web server port number (default: 3000)
     */
    getWebPort(): number;
    /**
     * Gets the backlog allowed count for TCP servers
     *
     * @returns The backlog count (default: 0)
     */
    getBacklogAllowedCount(): number;
    /**
     * Gets the shared server configuration
     *
     * This provides access to the shared Configuration object
     * which contains server-level settings like certificates, host, etc.
     *
     * @returns The shared Configuration object
     */
    getSharedConfig(): Configuration;
    /**
     * Gets the login server port for shard list
     *
     * This is the port used for login server connections (default: 8226)
     *
     * @returns The login server port number
     */
    getLoginServerPort(): number;
    /**
     * Gets the lobby server port for shard list
     *
     * This is the port used for lobby server connections (default: 7003)
     *
     * @returns The lobby server port number
     */
    getLobbyServerPort(): number;
    /**
     * Gets the diagnostic server port for shard list
     *
     * This is the port used for diagnostic server connections (default: 80)
     *
     * @returns The diagnostic server port number
     */
    getDiagnosticServerPort(): number;
}
