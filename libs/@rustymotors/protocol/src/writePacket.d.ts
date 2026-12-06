import { ServerLogger } from "@rustymotors/logging";
export declare function writePacket({ connectionId, data, log, }: {
    connectionId: string;
    data: Buffer;
    log?: ServerLogger;
}): void;
