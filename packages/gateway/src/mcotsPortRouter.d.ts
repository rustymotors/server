import { type ServerLogger, type TaggedTcpSocket } from "rusty-motors-shared";
/**
 * Handles the routing of messages for the MCOTS (Motor City Online Transaction Server) ports.
 *
 * @param taggedSocket - The socket object that contains the tagged information for routing.
 */
export declare function mcotsPortRouter({ taggedSocket, log, }: {
    taggedSocket: TaggedTcpSocket;
    log?: ServerLogger;
}): Promise<void>;
/**
 * Per-connection accumulator for partial inbound MCOTS framing.
 *
 * TCP can split a single MCOTS-framed packet across multiple `data` events,
 * or coalesce multiple packets into one. The router has to buffer until at
 * least one complete framed packet is available, otherwise the decryptor
 * gets called on a truncated body and the cipher stream desynchronizes for
 * the rest of the connection (every subsequent decrypt produces garbage).
 *
 * Cleared by {@link clearPartialBuffer} on disconnect.
 *
 * @internal exported for tests only.
 */
export declare const _mcotsPartialBuffers: Map<string, Buffer<ArrayBufferLike>>;
/**
 * Extract any complete MCOTS-framed packets from the head of the per-connection
 * accumulator. Incomplete trailing bytes are retained for the next call.
 *
 * Each emitted packet is a fresh slice of the accumulator and is safe to hand
 * to {@link parseInitialMessage} / decrypt as a whole — never a truncated body.
 *
 * @internal exported for tests only.
 */
export declare function _extractCompletePackets(connectionId: string, chunk: Buffer): {
    packets: Buffer[];
    resyncedBytes: number;
};
/**
 * Drop any retained partial buffer for a connection. Call on disconnect.
 */
export declare function clearPartialBuffer(connectionId: string): void;
