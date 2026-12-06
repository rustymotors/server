import type { PortRouter } from "./types.js";
import type { PortRouterRegistry } from "./routing/PortRouterRegistry.js";
/**
 * Sets the global port router registry.
 * This allows the Gateway to use PortRouterRegistry while maintaining
 * backward compatibility with the existing portRouters API.
 *
 * @param registry - The PortRouterRegistry instance to use
 */
export declare function setGlobalPortRouterRegistry(registry: PortRouterRegistry): void;
/**
 * Registers a router function for a specific port.
 *
 * @param port - The port number to associate with the router.
 * @param router - A function that handles the socket connection for the specified port.
 *
 * @deprecated Use PortRouterRegistry.registerPort() instead.
 * This function is maintained for backward compatibility.
 */
export declare function addPortRouter(port: number, router: PortRouter): void;
/**
 * Retrieves the router function associated with a given port.
 *
 * @param port - The port number for which to retrieve the router.
 * @returns A function that takes a socket and returns a promise resolving to void.
 *          If no router is found for the given port, returns the `notFoundRouter` function.
 */
export declare function getPortRouter(port: number): PortRouter;
/**
 * Clears all entries from the portRouters map.
 *
 * This function removes all key-value pairs from the portRouters map,
 * effectively resetting it to an empty state.
 */
export declare function clearPortRouters(): void;
