import { Bytable } from "@rustymotors/binary";
export declare class CarDecal extends Bytable {
    private backgroundImage_;
    private forgroundImage_;
    private color0_;
    private color1_;
    get serializeSize(): number;
    get backgroundImage(): number;
    setBackgroundImage(value: number): void;
    get forgroundImage(): number;
    setForgroundImage(value: number): void;
    get color0(): number;
    setColor0(value: number): void;
    get color1(): number;
    setColor1(value: number): void;
    serialize(): Buffer;
    deserialize(buffer: Buffer): void;
    toString(): string;
    toJSON(): {
        backgroundImage: number;
        forgroundImage: number;
        color0: number;
        color1: number;
    };
}
