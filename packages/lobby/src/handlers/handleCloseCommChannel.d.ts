import { BytableMessage } from "@rustymotors/binary";
import { type ServerLogger } from "rusty-motors-shared";
export declare function handleCloseCommChannel({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
