export declare class GenericRequestMessage {
    msgNo: number;
    data: Buffer;
    data2: Buffer;
    constructor();
    deserialize(buffer: Buffer): void;
    serialize(): Buffer;
    toString(): string;
}
