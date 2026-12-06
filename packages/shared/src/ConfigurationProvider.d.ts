import type { Configuration } from "./Configuration.js";
/**
 * Interface for objects that provide Gateway configuration
 * This allows services to access Gateway-specific configuration
 * without tight coupling to the Gateway package.
 */
export interface GatewayConfigurationProvider {
    getSharedConfig(): Configuration;
    getLoginServerPort(): number;
    getLobbyServerPort(): number;
    getDiagnosticServerPort(): number;
    getWebPort(): number;
}
/**
 * Global configuration provider
 *
 * This allows services (login, lobby, transaction) to access
 * GatewayConfiguration without tight coupling. Services can
 * get the shared Configuration object they need, and optionally
 * access Gateway-specific configuration values.
 */
declare class ConfigurationProvider {
    private gatewayConfigProvider;
    /**
     * Registers a GatewayConfigurationProvider instance
     *
     * @param provider - The provider to register
     */
    register(provider: GatewayConfigurationProvider): void;
    /**
     * Unregisters the GatewayConfigurationProvider
     */
    unregister(): void;
    /**
     * Gets the shared Configuration object
     *
     * Returns the Configuration from GatewayConfigurationProvider if available,
     * otherwise falls back to getServerConfiguration().
     *
     * @returns The shared Configuration object
     */
    getSharedConfiguration(): Configuration;
    /**
     * Gets the GatewayConfigurationProvider if registered
     *
     * @returns The provider or null if not registered
     */
    getGatewayConfigurationProvider(): GatewayConfigurationProvider | null;
    /**
     * Checks if GatewayConfigurationProvider is registered
     *
     * @returns true if provider is registered
     */
    isRegistered(): boolean;
}
export declare const configurationProvider: ConfigurationProvider;
export {};
