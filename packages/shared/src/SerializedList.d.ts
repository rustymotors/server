import type { Serializable } from "./types.js";
export declare class SerializedList<T extends Serializable> implements Serializable {
    private _items;
    private _itemSize;
    constructor(itemSize: number);
    get sizeOf(): number;
    deserialize(_buf: Buffer): void;
    serialize(): Buffer<ArrayBuffer>;
    add(item: T): void;
}
