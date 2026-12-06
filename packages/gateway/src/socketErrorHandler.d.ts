import { type ServerLogger } from "rusty-motors-shared";
/**
 * Handles socket errors by logging them.
 * Never throws - all errors are logged to prevent uncaught exceptions from crashing the server.
 *
 * @param {Object} params - The parameters for the socket error handler.
 * @param {string} params.connectionId - The ID of the connection where the error occurred.
 * @param {NodeJS.ErrnoException} params.error - The error object containing details of the socket error.
 * @param {ServerLogger} [params.log] - Optional logger instance for logging error details. Defaults to a server logger named "socketErrorHandler".
 */
export declare function socketErrorHandler({ connectionId, error, log, }: {
    connectionId: string;
    error: NodeJS.ErrnoException;
    log?: ServerLogger;
}): void;
