import { BytableBuffer } from "@rustymotors/binary";
export declare class PlayerPhysicalMessage extends BytableBuffer {
    _msgNo: number;
    _playerId: number;
    _bodytype: number;
    _hairColor: number;
    _skinColor: number;
    _shirtColor: number;
    _pantsColor: number;
    constructor();
    size(): number;
    serialize(): Buffer<ArrayBuffer>;
    toString(): string;
}
