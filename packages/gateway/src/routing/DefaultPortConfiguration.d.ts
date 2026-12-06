import type { PortRouter } from "../types.js";
import type { IPortRouterRegistry } from "./PortRouterRegistry.js";
/**
 * Creates the default port configuration for the Gateway server
 *
 * This function registers all the standard ports used by the game server:
 * - NPS (Network Play System) ports: 8226, 8227, 8228, 7003, 9000-9020, 10001
 * - MCOTS (Motor City Online Transaction Server) port: 43300
 *
 * @param registry - The port router registry to register ports in
 * @param npsRouter - The router function for NPS ports
 * @param mcotsRouter - The router function for MCOTS ports
 */
export declare function createDefaultPortConfiguration(registry: IPortRouterRegistry, npsRouter: PortRouter, mcotsRouter: PortRouter): void;
