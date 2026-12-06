import { Bytable } from "@rustymotors/binary";
export declare class CarId extends Bytable {
    private carId_;
    private brandedPartId_;
    private skinId_;
    private driverModelType_;
    private driverSkinColor_;
    private driverHairColor_;
    private driverShirtColor_;
    private driverPantsColor_;
    private flags_;
    private skinFlags_;
    private decal_;
    get serializeSize(): number;
    serialize(): Buffer;
    deserialize(buffer: Buffer): void;
    toString(): string;
    toJSON(): any;
}
