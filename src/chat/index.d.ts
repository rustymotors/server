import type { ServiceResponse } from "rusty-motors-shared";
import type { BufferSerializer } from "rusty-motors-protocol";
/**
 * Receive chat data
 *
 * @param connectionId - Connection ID
 * @param message - Message
 * @returns Service response
 */
declare function receiveChatData({ connectionId, message, }: {
    connectionId: string;
    message: BufferSerializer;
}): Promise<ServiceResponse>;
export { receiveChatData };
