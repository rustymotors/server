import { BytableMessage } from '@rustymotors/binary';
import { type Serializable } from 'rusty-motors-shared';
import { ServerLogger } from '@rustymotors/logging';
export declare function handleOpenCommChannel({ connectionId, message, log, }: {
    connectionId: string;
    message: BytableMessage;
    log?: ServerLogger;
}): Promise<{
    connectionId: string;
    messages: BytableMessage[];
}>;
export declare function createBytableMessage(msgCode: number, body: Serializable): BytableMessage;
export declare function createNPSChannelGrantedPacket(commId: number, commPort: number): BytableMessage;
export declare function parseOpenCommChannelMessage(buffer: Buffer): BytableMessage;
