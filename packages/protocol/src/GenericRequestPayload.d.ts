import { ServerMessagePayload } from "./ServerMessagePayload.js";
export declare class GenericRequestPayload extends ServerMessagePayload {
    data: number;
    data2: number;
    constructor();
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): GenericRequestPayload;
    getDataBuffer(): Buffer;
    setDataBuffer(data: Buffer): void;
}
