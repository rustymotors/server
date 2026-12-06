import { ServerMessagePayload } from "./ServerMessagePayload.js";
export declare class GenericReplyPayload extends ServerMessagePayload {
    msgReply: number;
    result: number;
    data: number;
    data2: number;
    constructor();
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): GenericReplyPayload;
    getDataBuffer(): Buffer;
    setDataBuffer(data: Buffer): void;
}
