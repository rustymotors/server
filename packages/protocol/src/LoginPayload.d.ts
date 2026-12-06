import { ServerMessagePayload } from "./ServerMessagePayload.js";
export declare class LoginPayload extends ServerMessagePayload {
    customerId: number;
    personaId: number;
    lotOwnerId: number;
    brandedPartId: number;
    skinId: number;
    personaName: string;
    mcVersion: number;
    getByteSize(): number;
    serialize(): Buffer;
    deserialize(data: Buffer): LoginPayload;
    toString(): string;
}
