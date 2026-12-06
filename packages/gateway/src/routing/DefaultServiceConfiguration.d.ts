import type { IServiceRegistry } from './ServiceRegistry.js';
/**
 * Creates the default NPS service configuration.
 *
 * This function registers all the standard NPS services:
 * - Lobby service (port 7003, 9000-9020, 10001)
 * - Login service (port 8226)
 * - Persona service (port 8228)
 * - Chat service (port 8227)
 *
 * @param registry - The service registry to register services in
 */
export declare function createDefaultServiceConfiguration(registry: IServiceRegistry): void;
