import type http from "node:http";
import type { GatewayConfiguration } from "./configuration/GatewayConfiguration.js";
/**
 * Initializes route handlers with Gateway configuration
 *
 * @param config - The GatewayConfiguration instance to use for handlers
 */
export declare function initializeRouteHandlers(config?: GatewayConfiguration): void;
/**
 * Handles incoming HTTP requests and sends appropriate responses based on the request URL.
 *
 * @param request - The incoming HTTP request object.
 * @param response - The HTTP response object to send data back to the client.
 *
 * The function processes the following routes:
 * - `/`: Responds with "Hello, world!".
 * - `/games/EA_Seattle/MotorCity/UpdateInfo`, `/games/EA_Seattle/MotorCity/NPS`, `/games/EA_Seattle/MotorCity/MCO`: Responds with predefined Castanet response headers and body.
 * - `/AuthLogin`: Calls `handleAuthLogin` to process authentication login.
 * - `/ShardList/`: Responds with a generated shard list based on server configuration.
 * - `/cert`: Responds with a certificate based on server configuration.
 * - `/key`: Responds with a key based on server configuration.
 * - `/registry`: Responds with registry information based on server configuration.
 * - Any other route: Responds with a 404 status code and "Not found" message.
 */
export declare function processHttpRequest(request: http.IncomingMessage, response: http.ServerResponse): Promise<void>;
