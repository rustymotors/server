export declare class MessageNodeOld {
    header: {
        length: number;
        mcoSig: string;
    };
    seq: number;
    flags: number;
    data: Buffer;
    msgNo: number;
    constructor();
    get size(): number;
    /**
     *
     * @param {Buffer} packet
     */
    deserialize(packet: Buffer): void;
    /**
     *
     * @return {Buffer}
     */
    serialize(): Buffer;
    toString(): string;
}
