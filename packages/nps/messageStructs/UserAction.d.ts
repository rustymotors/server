import type { ISerializable } from "rusty-motors-nps";
export declare class UserAction implements ISerializable {
    private name;
    private _endTimeMaybe;
    private _b1;
    private _b2;
    private _initiator;
    private _startComment;
    private _endComment;
    constructor(name: string);
    serialize(): Buffer;
    deserialize(data: Buffer): void;
    getByteSize(): number;
    setData(): void;
    getData(): Buffer;
    static fromBytes(name: string, bytes: Buffer): UserAction;
    toBytes(): Buffer;
    toString(): string;
    toHex(): string;
    getSize(): number;
    set({ endTimeMaybe, b1, b2, initiator, startComment, endComment, }: {
        endTimeMaybe?: number;
        b1?: number;
        b2?: number;
        initiator: string;
        startComment: string;
        endComment?: string;
    }): void;
    clear(): void;
    updateEmptyValuesFrom(other: UserAction): void;
}
