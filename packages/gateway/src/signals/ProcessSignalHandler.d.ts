import type { ServerLogger } from "rusty-motors-shared";
/**
 * Interface for objects that can handle shutdown
 */
export interface ShutdownHandler {
    shutdown(): Promise<void>;
}
/**
 * Interface for process signal handling
 */
export interface ISignalHandler {
    registerShutdownHandler(handler: ShutdownHandler): void;
    unregisterShutdownHandler(): void;
}
/**
 * Handles process signals (SIGINT, exit) for graceful shutdown
 *
 * This class is decoupled from ConsoleThread and only handles process signals.
 * ConsoleThread handles keyboard input separately and emits events that Gateway
 * can listen to independently.
 *
 * Note: This handler only responds to process signals, not keyboard input events.
 */
export declare class ProcessSignalHandler implements ISignalHandler {
    private shutdownHandler;
    private readonly log;
    private sigintListener;
    private exitListener;
    constructor(log: ServerLogger);
    /**
     * Registers a shutdown handler for process signals
     *
     * If a handler is already registered, it will be unregistered first.
     *
     * @param handler - The shutdown handler to call when SIGINT is received
     */
    registerShutdownHandler(handler: ShutdownHandler): void;
    /**
     * Unregisters the shutdown handler and removes signal listeners
     */
    unregisterShutdownHandler(): void;
}
