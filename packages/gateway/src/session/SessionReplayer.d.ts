import type { ServerLogger } from "rusty-motors-shared";
import type { RecordedSession, SessionEvent } from "./SessionRecorder.js";
/**
 * Options for replaying a session
 */
export interface ReplayOptions {
    /**
     * Whether to validate that server responses match recorded responses
     */
    validateResponses?: boolean;
    /**
     * Whether to use recorded timings (add delays between events)
     */
    useTimings?: boolean;
    /**
     * Timeout for the replay in milliseconds
     */
    timeout?: number;
    /**
     * Callback for each event during replay
     */
    onEvent?: (event: SessionEvent) => void;
}
/**
 * Result of replaying a session
 */
export interface ReplayResult {
    success: boolean;
    eventsProcessed: number;
    errors: string[];
    warnings: string[];
    responseMismatches?: Array<{
        eventIndex: number;
        expected: string;
        actual: string;
    }>;
}
/**
 * Replays recorded sessions for testing
 */
export declare class SessionReplayer {
    private readonly log;
    private readonly fixturesDirectory;
    constructor(log: ServerLogger, fixturesDirectory?: string);
    /**
     * Load a recorded session from disk
     */
    loadSession(filename: string): RecordedSession | null;
    /**
     * Get all available session files
     */
    listSessions(): string[];
    /**
     * Replay a session by sending events to a handler function
     */
    replaySession(session: RecordedSession, handler: {
        onConnect: (port: number, connectionId: string, remoteAddress?: string) => Promise<void>;
        onDataIn: (port: number, connectionId: string, data: Buffer) => Promise<void>;
        onDisconnect: (port: number, connectionId: string) => Promise<void>;
    }, options?: ReplayOptions): Promise<ReplayResult>;
    /**
     * Extract only the data_in events from a session (useful for quick replay)
     */
    extractDataInEvents(session: RecordedSession): Array<{
        port: number;
        connectionId: string;
        data: Buffer;
    }>;
}
