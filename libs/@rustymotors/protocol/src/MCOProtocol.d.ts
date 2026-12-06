import { Socket } from "node:net";
import { ServerLogger } from "@rustymotors/logging";
declare class MCOProtocol {
    private connections;
    constructor();
    getConnection(connectionId: string): {
        socket: Socket;
        port: number;
    };
    acceptIncomingSocket({ connectionId, port, socket, log, }: {
        connectionId: string;
        port: number;
        socket: Socket;
        log?: ServerLogger;
    }): void;
    receivePacket({ connectionId, data, log, }: {
        connectionId: string;
        data: Buffer;
        log?: ServerLogger;
    }): void;
}
/**
 * Returns a singleton instance of the MCOProtocol class.
 * If the instance does not already exist, it creates a new one.
 *
 * @returns {MCOProtocol} The singleton instance of the MCOProtocol class.
 */
export declare function getMCOProtocolInstance(): MCOProtocol;
export {};
