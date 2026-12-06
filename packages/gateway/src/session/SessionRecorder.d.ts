import type { ServerLogger } from "rusty-motors-shared";
/**
 * Represents a single event in a recorded session
 */
export interface SessionEvent {
    timestamp: number;
    type: "connect" | "data_in" | "data_out" | "disconnect" | "error";
    port?: number;
    connectionId?: string;
    data?: string;
    remoteAddress?: string;
    error?: string;
}
/**
 * Represents a complete recorded session
 */
export interface RecordedSession {
    metadata: {
        recordedAt: string;
        recordedBy: string;
        description?: string;
        ports: number[];
        connectionIds: string[];
    };
    events: SessionEvent[];
}
/**
 * Records client-server communication sessions for use as test fixtures
 */
export declare class SessionRecorder {
    private readonly sessions;
    private readonly log;
    private readonly outputDirectory;
    private recordingEnabled;
    constructor(log: ServerLogger, outputDirectory?: string);
    /**
     * Enable or disable recording
     */
    setRecordingEnabled(enabled: boolean): void;
    /**
     * Check if recording is enabled
     */
    isRecordingEnabled(): boolean;
    /**
     * Start recording a new session
     */
    startSession(connectionId: string, port: number, remoteAddress: string): void;
    /**
     * Record incoming data from client
     */
    recordDataIn(connectionId: string, port: number, data: Buffer): void;
    /**
     * Record outgoing data to client
     */
    recordDataOut(connectionId: string, port: number, data: Buffer): void;
    /**
     * Record session disconnect
     */
    recordDisconnect(connectionId: string, port: number): void;
    /**
     * Record an error event
     */
    recordError(connectionId: string, port: number, error: string): void;
    /**
     * Save a session to disk
     */
    saveSession(connectionId: string, description?: string): string | null;
    /**
     * Save all active sessions
     */
    saveAllSessions(description?: string): string[];
    /**
     * Get a session (for inspection)
     */
    getSession(connectionId: string): RecordedSession | undefined;
    /**
     * Clear a session from memory
     */
    clearSession(connectionId: string): void;
    /**
     * Clear all sessions from memory
     */
    clearAllSessions(): void;
}
