/**
 * Transactions Handler Registry
 *
 * This module uses the MessageHandlerRegistry to register all MCOTS transaction message handlers.
 * Handles port 43300 (MCOTS protocol).
 */
import type { MessageHandlerResult } from '../types.js';
type TransactionsHandlerFn = (args: any) => Promise<MessageHandlerResult>;
interface TransactionsHandlerEntry {
    opCode: number;
    name: string;
    handler: TransactionsHandlerFn;
}
declare class TransactionsRegistry {
    private readonly handlers;
    register(entry: TransactionsHandlerEntry): this;
    getHandler(opCode: number): TransactionsHandlerEntry | undefined;
}
/**
 * Creates and returns a configured transactions handler registry.
 *
 * @returns A MessageHandlerRegistry configured with all MCOTS transaction handlers
 */
export declare function createTransactionsHandlerRegistry(): TransactionsRegistry;
/**
 * Gets the singleton transactions handler registry instance.
 */
export declare function getTransactionsHandlerRegistry(): TransactionsRegistry;
/**
 * Clears the singleton transactions handler registry.
 * Useful for testing.
 */
export declare function clearTransactionsHandlerRegistry(): void;
export {};
