import type { PortRouter } from "../types.js";
/**
 * Represents a mapping between a port number and its router
 */
export interface PortMapping {
    port: number;
    router: PortRouter;
}
/**
 * Interface for port router configuration
 */
export interface IPortRouterRegistry {
    registerPort(port: number, router: PortRouter): void;
    registerPortRange(start: number, end: number, router: PortRouter): void;
    getRouter(port: number): PortRouter | undefined;
    getMappings(): PortMapping[];
    clear(): void;
}
/**
 * Manages port-to-router mappings
 *
 * This class handles the registration and retrieval of port routers,
 * allowing ports to be registered individually or in ranges.
 */
export declare class PortRouterRegistry implements IPortRouterRegistry {
    private readonly mappings;
    /**
     * Registers a single port with a router
     *
     * @param port - The port number to register (0-65535)
     * @param router - The router function to handle connections on this port
     * @throws {Error} If the port is invalid or already registered
     */
    registerPort(port: number, router: PortRouter): void;
    /**
     * Registers a range of ports with the same router
     *
     * @param start - The starting port number (inclusive)
     * @param end - The ending port number (inclusive)
     * @param router - The router function to handle connections on these ports
     * @throws {Error} If any port is invalid, start > end, or any port is already registered
     */
    registerPortRange(start: number, end: number, router: PortRouter): void;
    /**
     * Gets the router for a specific port
     *
     * @param port - The port number to look up
     * @returns The router function for the port, or undefined if not registered
     * @throws {Error} If the port is invalid
     */
    getRouter(port: number): PortRouter | undefined;
    /**
     * Gets all port mappings
     *
     * @returns An array of PortMapping objects representing all registered ports
     */
    getMappings(): PortMapping[];
    /**
     * Clears all registered port mappings
     */
    clear(): void;
}
