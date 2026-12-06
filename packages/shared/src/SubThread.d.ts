/**
 * @module SubThread
 */
import { EventEmitter } from "node:events";
import { type ServerLogger } from "rusty-motors-shared";
export declare class SubThread extends EventEmitter {
    name: string;
    log: ServerLogger;
    loopInterval: number;
    timer: NodeJS.Timeout | null;
    /**
     * @param {string} name
     * @param {erverLogger} log
     * @param {number} [loopInterval=100]
     */
    constructor(name: string, log?: ServerLogger, loopInterval?: number);
    init(): void;
    run(): void;
    shutdown(): void;
}
