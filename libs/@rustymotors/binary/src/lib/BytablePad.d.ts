export declare class BytablePad {
    private readonly size_;
    constructor(size_: number);
    get serializeSize(): number;
    serialize(): Buffer;
    deserialize(_buf: Buffer): void;
}
