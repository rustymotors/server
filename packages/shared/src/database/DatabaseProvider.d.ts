import type { IDatabaseServices, ISessionStore, IGameDataStore, IAuthStore } from "./interfaces.js";
/**
 * Global database provider following the 12-factor app pattern.
 *
 * This provider allows services (login, lobby, transaction) to access
 * database stores without tight coupling. Services can get the store
 * instances they need through this provider.
 *
 * Usage:
 * 1. At application startup, create database services and register them:
 *    ```
 *    const services = createDatabaseServices({ postgresUrl, sqlitePath });
 *    databaseProvider.register(services);
 *    ```
 *
 * 2. In handlers/services, access stores via the provider:
 *    ```
 *    const sessionStore = databaseProvider.getSessionStore();
 *    const user = await sessionStore.getUser(userId);
 *    ```
 *
 * 3. In tests, register mock implementations:
 *    ```
 *    databaseProvider.register({ session: mockSession, ... });
 *    ```
 */
declare class DatabaseProvider {
    private services;
    /**
     * Registers database services instance
     *
     * @param services - The database services to register
     */
    register(services: IDatabaseServices): void;
    /**
     * Unregisters the database services
     * Primarily used for testing cleanup
     */
    unregister(): void;
    /**
     * Gets the session store for runtime session/connection management
     *
     * @returns The session store instance
     * @throws Error if provider not initialized
     */
    getSessionStore(): ISessionStore;
    /**
     * Gets the game data store for persistent game data (vehicles, parts, players)
     *
     * @returns The game data store instance
     * @throws Error if provider not initialized
     */
    getGameDataStore(): IGameDataStore;
    /**
     * Gets the auth store for authentication and local session cache
     *
     * @returns The auth store instance
     * @throws Error if provider not initialized
     */
    getAuthStore(): IAuthStore;
    /**
     * Checks if database services are registered
     *
     * @returns true if services are registered
     */
    isRegistered(): boolean;
}
export declare const databaseProvider: DatabaseProvider;
export {};
