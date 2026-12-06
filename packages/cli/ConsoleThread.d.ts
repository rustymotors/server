import type { Gateway } from "rusty-motors-gateway";
import { type ServerLogger, SubThread, type KeypressEvent } from "rusty-motors-shared";
/**
 * @module ConsoleThread
 */
/**
 * Console thread
 */
export declare class ConsoleThread extends SubThread {
    static _instance: ConsoleThread;
    parentThread: Gateway;
    /**
     * @param {object} options
     * @param {Gateway} options.parentThread The parent thread
     * @param {ServerLogger} options.log The logger
     */
    constructor({ parentThread, log, }: {
        parentThread: Gateway;
        log: ServerLogger;
    });
    /** @param {KeypressEvent} key */
    handleKeypressEvent(key: KeypressEvent): void;
    init(): void;
    run(): void;
    stop(): void;
}
