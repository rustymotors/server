import { BytableBuffer } from "@rustymotors/binary";
export declare class Part extends BytableBuffer {
    _partId: number;
    _parentPartId: number;
    _brandedPartId: number;
    _repairPrice: number;
    _junkPrice: number;
    _wear: number;
    _attachmentPoint: number;
    _damage: number;
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
export declare class PartsAssemblyMessage extends BytableBuffer {
    _msgNo: number;
    _ownerId: number;
    _numberOfParts: number;
    _partList: Part[];
    constructor(ownerId: number);
    get serializeSize(): number;
    serialize(): Buffer<ArrayBuffer>;
}
