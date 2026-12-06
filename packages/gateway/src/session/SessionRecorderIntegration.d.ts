import type { ServerLogger } from "rusty-motors-shared";
import { SessionRecorder } from "./SessionRecorder.js";
/**
 * Initialize the global session recorder
 */
export declare function initializeSessionRecorder(log: ServerLogger, outputDirectory?: string): SessionRecorder;
/**
 * Get the global session recorder instance
 */
export declare function getSessionRecorder(): SessionRecorder | null;
/**
 * Enable or disable session recording
 */
export declare function setRecordingEnabled(enabled: boolean): void;
/**
 * Save all active sessions
 */
export declare function saveAllSessions(description?: string): string[];
