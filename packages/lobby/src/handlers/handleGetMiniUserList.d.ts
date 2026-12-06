import type { ServerLogger } from "rusty-motors-shared";
import { BytableMessage } from "@rustymotors/binary";
export declare function handleGetMiniUserList({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
