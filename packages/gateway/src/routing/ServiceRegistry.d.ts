/**
 * Service Registry for routing messages to appropriate service handlers.
 *
 * This implements the Open/Closed Principle - the routing mechanism is open
 * for extension (new services can be registered) but closed for modification
 * (adding new services doesn't require changing the router code).
 */
import type { ServerLogger } from 'rusty-motors-shared';
/**
 * Common serializable interface for messages.
 */
export interface Serializable {
    serialize(): Buffer;
}
/**
 * Handler function type for processing messages on a service.
 * Uses a flexible type to accommodate different handler signatures across packages.
 *
 * The handler receives:
 * - connectionId: unique identifier for the connection
 * - message: the incoming message (type varies by service)
 * - log: optional logger instance
 *
 * Returns a promise with connectionId and array of response messages.
 */
export type ServiceHandler = (args: {
    connectionId: string;
    message: Serializable;
    log?: ServerLogger;
}) => Promise<{
    connectionId: string;
    messages: Serializable[];
}>;
/**
 * Configuration for a service that handles messages on specific ports.
 */
export interface ServiceConfig {
    /** Human-readable name for the service (for logging) */
    name: string;
    /** Port numbers this service handles */
    ports: number[];
    /**
     * The handler function for processing messages.
     * Type is relaxed to allow different service handler signatures.
     */
    handler: (...args: any[]) => Promise<any>;
}
/**
 * Interface for the service registry.
 */
export interface IServiceRegistry {
    register(config: ServiceConfig): void;
    getHandler(port: number): ServiceConfig['handler'] | undefined;
    getServiceName(port: number): string | undefined;
    getRegisteredPorts(): number[];
    clear(): void;
}
/**
 * Registry that maps ports to service handlers.
 *
 * This allows new services to be added without modifying the routing code,
 * following the Open/Closed Principle.
 *
 * @example
 * ```typescript
 * const registry = new ServiceRegistry();
 *
 * registry.register({
 *     name: 'lobby',
 *     ports: [7003],
 *     handler: receiveLobbyData
 * });
 *
 * registry.register({
 *     name: 'login',
 *     ports: [8226],
 *     handler: receiveLoginData
 * });
 *
 * // In the router:
 * const handler = registry.getHandler(port);
 * if (handler) {
 *     const result = await handler({ connectionId, message, log });
 * }
 * ```
 */
export declare class ServiceRegistry implements IServiceRegistry {
    private readonly handlers;
    /**
     * Registers a service configuration.
     *
     * @param config - The service configuration to register
     * @throws {Error} If any port is invalid or already registered
     */
    register(config: ServiceConfig): void;
    /**
     * Gets the handler function for a specific port.
     *
     * @param port - The port to look up
     * @returns The handler function, or undefined if not registered
     */
    getHandler(port: number): ServiceHandler | undefined;
    /**
     * Gets the service name for a specific port.
     *
     * @param port - The port to look up
     * @returns The service name, or undefined if not registered
     */
    getServiceName(port: number): string | undefined;
    /**
     * Gets all registered port numbers.
     *
     * @returns Array of registered port numbers
     */
    getRegisteredPorts(): number[];
    /**
     * Clears all registered services.
     */
    clear(): void;
}
/**
 * Gets the global service registry instance, creating it if needed.
 */
export declare function getServiceRegistry(): ServiceRegistry;
/**
 * Sets the global service registry instance.
 * Useful for testing or custom configurations.
 */
export declare function setServiceRegistry(registry: ServiceRegistry): void;
/**
 * Clears the global service registry.
 * Useful for testing.
 */
export declare function clearServiceRegistry(): void;
