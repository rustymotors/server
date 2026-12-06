import { MessageNode } from "rusty-motors-shared";
export declare class TClientConnectMessage extends MessageNode {
    _msgNo: number;
    _customerId: number;
    _personaId: number;
    _customerName: string;
    _personaName: string;
    _mcVersion: string;
    constructor();
    size(): number;
    deserialize(buffer: Buffer): this;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
