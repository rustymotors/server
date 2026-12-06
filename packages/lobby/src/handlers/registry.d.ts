import type { BytableMessage, BytableBuffer } from '@rustymotors/binary';
import type { ServerLogger } from 'rusty-motors-shared';
/**
 * Handler arguments type for lobby handlers.
 */
export interface LobbyHandlerArgs {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}
/**
 * Handler result type for lobby handlers.
 */
export interface LobbyHandlerResult {
    connectionId: string;
    messages: BytableBuffer[];
}
type LobbyHandlerFn = (args: any) => Promise<any>;
interface LobbyHandlerEntry {
    opCode: number;
    name: string;
    handler: LobbyHandlerFn;
}
declare class LobbyRegistry {
    private readonly handlers;
    register(entry: LobbyHandlerEntry): this;
    getHandler(opCode: number): LobbyHandlerEntry | undefined;
}
/**
 * Creates and returns a configured lobby handler registry.
 *
 * @returns A LobbyRegistry configured with all lobby handlers
 */
export declare function createLobbyHandlerRegistry(): LobbyRegistry;
/**
 * Gets the singleton lobby handler registry instance.
 *
 * @returns The lobby handler registry
 */
export declare function getLobbyHandlerRegistry(): LobbyRegistry;
/**
 * Clears the singleton lobby handler registry.
 * Useful for testing.
 */
export declare function clearLobbyHandlerRegistry(): void;
export {};
