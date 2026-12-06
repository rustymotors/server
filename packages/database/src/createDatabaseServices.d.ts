import type { IDatabaseServices, ServerLogger } from "rusty-motors-shared";
export interface DatabaseServicesConfig {
    postgresUrl: string;
    sqlitePath: string;
    logger?: ServerLogger;
}
/**
 * Factory function to create database services
 *
 * This follows the 12-factor app pattern by accepting configuration
 * as parameters rather than reading from environment directly.
 *
 * @param config - Database configuration
 * @returns IDatabaseServices instance with all stores initialized
 */
export declare function createDatabaseServices(config: DatabaseServicesConfig): IDatabaseServices;
