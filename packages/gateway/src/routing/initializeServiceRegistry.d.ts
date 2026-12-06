/**
 * Initializes the global service registry with default NPS services.
 *
 * This should be called once during server startup, after the database
 * services are initialized but before the gateway starts accepting connections.
 *
 * @example
 * ```typescript
 * import { initializeServiceRegistry } from 'rusty-motors-gateway';
 *
 * // In main()
 * initializeServiceRegistry();
 * ```
 */
export declare function initializeServiceRegistry(): void;
