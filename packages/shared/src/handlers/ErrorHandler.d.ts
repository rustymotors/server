/**
 * Error handling utilities for message handlers.
 *
 * Provides consistent error wrapping and logging for all handlers across the MCOS server.
 */
import type { HandlerContext, HandlerResult } from './HandlerTypes.js';
import { HandlerError } from './HandlerTypes.js';
/**
 * Wraps an error with handler context information and logs it.
 *
 * @param connectionId - The connection where the error occurred
 * @param handlerName - Name of the handler that failed
 * @param error - The original error
 * @returns A structured HandlerError with full context
 *
 * @example
 * ```typescript
 * try {
 *     // handler logic
 * } catch (error) {
 *     throw wrapHandlerError(connectionId, 'handleOpenCommChannel', error);
 * }
 * ```
 */
export declare function wrapHandlerError(connectionId: string, handlerName: string, error: unknown): HandlerError;
/**
 * Higher-order function that wraps a handler with error boundary.
 * Catches any errors, logs them, and re-throws as HandlerError.
 *
 * This implements the Decorator pattern for cross-cutting error handling.
 *
 * @param handlerName - Name of the handler (for logging)
 * @param handler - The handler function to wrap
 * @returns A wrapped handler with error handling
 *
 * @example
 * ```typescript
 * const safeHandler = withErrorBoundary(
 *     'handleOpenCommChannel',
 *     async (ctx, msg) => {
 *         // handler implementation
 *         return { connectionId: ctx.connectionId, messages: [] };
 *     }
 * );
 * ```
 */
export declare function withErrorBoundary<TMsg, TResult>(handlerName: string, handler: (ctx: HandlerContext, msg: TMsg) => Promise<HandlerResult<TResult>>): (ctx: HandlerContext, msg: TMsg) => Promise<HandlerResult<TResult>>;
/**
 * Creates a validation error for invalid message content.
 *
 * @param connectionId - The connection ID
 * @param fieldName - The field that failed validation
 * @param reason - Why validation failed
 * @returns A HandlerError with VALIDATION_ERROR code
 */
export declare function createValidationError(connectionId: string, fieldName: string, reason: string): HandlerError;
/**
 * Creates an error for unsupported message codes.
 *
 * @param connectionId - The connection ID
 * @param messageCode - The unsupported message code
 * @returns A HandlerError with UNSUPPORTED_MESSAGE code
 */
export declare function createUnsupportedMessageError(connectionId: string, messageCode: number): HandlerError;
/**
 * Creates an error for missing encryption session.
 *
 * @param connectionId - The connection ID
 * @returns A HandlerError with NO_ENCRYPTION code
 */
export declare function createNoEncryptionError(connectionId: string): HandlerError;
/**
 * Creates an error for missing user session.
 *
 * @param connectionId - The connection ID
 * @returns A HandlerError with NO_SESSION code
 */
export declare function createNoSessionError(connectionId: string): HandlerError;
