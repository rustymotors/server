/**
 * Generate a shard list web document
 *
 * @param {string} shardHost - The host address for the shard server
 * @param {number} loginServerPort - The port for the login server (default: 8226)
 * @param {number} lobbyServerPort - The port for the lobby server (default: 7003)
 * @param {number} diagnosticServerPort - The port for the diagnostic server (default: 80)
 */
export declare function generateShardList(shardHost: string, loginServerPort?: number, lobbyServerPort?: number, diagnosticServerPort?: number): string;
